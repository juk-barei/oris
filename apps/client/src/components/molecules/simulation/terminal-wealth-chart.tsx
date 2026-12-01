import { plural, useLanguage } from '@/i18n';
import type { SimulationResult } from '@/lib/simulation/types';
import {
  formatCompactCurrency,
  formatCount,
  formatCurrency,
  formatFractionPercent,
} from '@/lib/format';
import { ChartAxes } from './chart-axes';
import { ChartFrame } from './chart-frame';
import {
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  scaleLinear,
  ticks,
} from './chart-utils';

const RUIN_SLOT_WIDTH = 56;
const RUIN_GAP = 12;
const MAX_BAR_WIDTH = 48;

export interface TerminalWealthChartProps {
  result: SimulationResult;
}

export function TerminalWealthChart({ result }: TerminalWealthChartProps) {
  const { dict, language } = useLanguage();
  const text = dict.terminalWealthChart;
  const bins = result.terminalWealthBins;
  const players = Math.max(1, result.params.players);
  const ruinShare = result.terminalRuinCount / players;
  const maxShare = Math.max(
    ruinShare,
    ...bins.map((bin) => bin.count / players),
  );
  const yMax = maxShare > 0 ? maxShare : 1;
  const bottom = CHART_HEIGHT - CHART_PADDING.bottom;
  const top = CHART_PADDING.top;
  const plotLeft = CHART_PADDING.left;
  const wealthLeft = plotLeft + RUIN_SLOT_WIDTH + RUIN_GAP;
  const wealthRight = CHART_WIDTH - CHART_PADDING.right;
  const wealthWidth = Math.max(1, wealthRight - wealthLeft);
  const slotWidth = bins.length > 0 ? wealthWidth / bins.length : wealthWidth;

  const y = (share: number) => scaleLinear(share, [0, yMax], [bottom, top]);
  const yTicks = ticks(0, yMax, 4);
  const ruinX = plotLeft + RUIN_SLOT_WIDTH / 2;
  const ruinBarWidth = Math.min(MAX_BAR_WIDTH, RUIN_SLOT_WIDTH - 16);
  const ruinPercent = formatFractionPercent(ruinShare, 1, language);

  const tickIndices = new Set<number>();
  const tickStep = Math.max(1, Math.ceil(bins.length / 5));
  for (let index = 0; index < bins.length; index += tickStep) {
    tickIndices.add(index);
  }
  if (bins.length > 0) tickIndices.add(bins.length - 1);

  const tickIndexByStart = new Map(
    bins.map((bin, index) => [bin.start, index]),
  );
  const xTicks = Array.from(tickIndices, (index) => bins[index].start);
  const xForTick = (tick: number) =>
    wealthLeft + slotWidth * (tickIndexByStart.get(tick) ?? 0);
  const formatX = (tick: number) => {
    const bin = bins[tickIndexByStart.get(tick) ?? 0];
    return bin?.overflow
      ? `${text.overflowPrefix} ${formatCompactCurrency(bin.start, language)}`
      : formatCompactCurrency(tick, language);
  };

  const noSurvivors = bins.length === 0;
  const description = `${text.description} ${text.ruinDefinition} ${text.ruinLegend}: ${ruinPercent}. ${text.medianFinal}: ${formatCurrency(result.summary.medianFinal, 0, language)}.${noSurvivors ? ` ${text.noSurvivors}` : ''}`;

  return (
    <ChartFrame
      title={text.title}
      description={description}
      legend={[
        { label: text.ruinLegend, color: CHART_COLORS.red },
        { label: text.wealthLegend, color: CHART_COLORS.primary },
      ]}
    >
      <svg
        role="img"
        aria-label={`${text.ariaLabel}. ${text.ruinLegend}: ${ruinPercent}.`}
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>{text.ariaLabel}</title>
        <desc>{description}</desc>

        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={xForTick}
          yForTick={y}
          formatX={formatX}
          formatY={(tick) => formatFractionPercent(tick, 1, language)}
          xLabel={text.axisBankroll}
        />

        <rect
          x={ruinX - ruinBarWidth / 2}
          y={y(ruinShare)}
          width={ruinBarWidth}
          height={bottom - y(ruinShare)}
          fill={CHART_COLORS.red}
          fillOpacity={0.9}
        >
          <title>
            {`${text.ruinLegend}: ${ruinPercent} (${formatCount(result.terminalRuinCount, language)} ${plural(result.terminalRuinCount, text.playerNoun)})`}
          </title>
        </rect>
        <text
          x={ruinX}
          y={y(ruinShare) - 4}
          textAnchor="middle"
          className="fill-ink-muted font-mono"
          fontSize={10}
        >
          {ruinPercent}
        </text>
        <text
          x={ruinX}
          y={CHART_HEIGHT - 12}
          textAnchor="middle"
          className="fill-ink-muted"
          fontSize={12}
        >
          {text.ruinLegend}
        </text>

        {noSurvivors ? (
          <text
            x={(wealthLeft + wealthRight) / 2}
            y={(top + bottom) / 2}
            textAnchor="middle"
            className="fill-ink-muted"
            fontSize={12}
          >
            {text.noSurvivors}
          </text>
        ) : (
          bins.map((bin, index) => {
            const share = bin.count / players;
            const center = wealthLeft + slotWidth * (index + 0.5);
            const barWidth = Math.min(MAX_BAR_WIDTH, slotWidth * 0.8);
            const range = bin.overflow
              ? `${text.overflowPrefix} ${formatCurrency(bin.start, 0, language)}`
              : `${formatCurrency(bin.start, 0, language)}–${formatCurrency(bin.end, 0, language)}`;

            return (
              <rect
                key={`${bin.start}-${index}`}
                x={center - barWidth / 2}
                y={y(share)}
                width={barWidth}
                height={bottom - y(share)}
                fill={CHART_COLORS.primary}
                fillOpacity={0.75}
              >
                <title>
                  {`${range}: ${formatFractionPercent(share, 1, language)} (${formatCount(bin.count, language)} ${plural(bin.count, text.playerNoun)})`}
                </title>
              </rect>
            );
          })
        )}
      </svg>
    </ChartFrame>
  );
}

export default TerminalWealthChart;
