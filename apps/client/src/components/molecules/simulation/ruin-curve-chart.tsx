import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactNumber, formatFractionPercent } from '@/lib/format';
import { useLanguage } from '@/i18n';
import { ChartAxes } from './chart-axes';
import { ChartFrame } from './chart-frame';
import {
  buildLinePath,
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  getVariantColor,
  scaleLinear,
  ticks,
} from './chart-utils';

export function findHalfLifeRound(ruinCurve: number[]): number | null {
  for (let round = 0; round < ruinCurve.length; round += 1) {
    if (ruinCurve[round] >= 0.5) return round;
  }
  return null;
}

interface SurvivalSeries {
  result: SimulationResult;
  label: string;
  color: string;
  dash?: string;
}

export interface RuinCurveChartProps {
  result: SimulationResult;
  variantLabel?: string;
  comparisons?: Array<{
    result: SimulationResult;
    label: string;
    color?: string;
  }>;
}

export function RuinCurveChart({
  result,
  variantLabel,
  comparisons,
}: RuinCurveChartProps) {
  const { dict, language } = useLanguage();
  const text = dict.ruinCurveChart;
  const hasComparisons = Boolean(comparisons && comparisons.length > 0);
  const series: SurvivalSeries[] = [
    {
      result,
      label: hasComparisons
        ? (variantLabel ?? text.selectedVariant)
        : text.playersNotRuined,
      color: getVariantColor(0),
    },
    ...(comparisons ?? []).map((comparison, index) => ({
      result: comparison.result,
      label: comparison.label,
      color: comparison.color ?? getVariantColor(index + 1),
      dash: '5 3',
    })),
  ];

  const lastRound = Math.max(
    1,
    ...series.map((entry) => entry.result.ruinCurve.length - 1),
  );

  const x = (index: number) =>
    scaleLinear(
      index,
      [0, lastRound],
      [CHART_PADDING.left, CHART_WIDTH - CHART_PADDING.right],
    );
  const y = (value: number) =>
    scaleLinear(
      value,
      [0, 1],
      [CHART_HEIGHT - CHART_PADDING.bottom, CHART_PADDING.top],
    );

  const yTicks = ticks(0, 1, 5);
  const xTicks = ticks(0, lastRound, 5);

  const legend = [
    ...series.map((entry) => ({ label: entry.label, color: entry.color })),
    { label: text.bankrollHalfLife, color: CHART_COLORS.gray },
  ];

  return (
    <ChartFrame
      title={text.title}
      description={text.description}
      legend={legend}
    >
      <svg
        role="img"
        aria-label={text.ariaLabel}
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>{text.ariaLabel}</title>
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={x}
          yForTick={y}
          formatX={(tick) => formatCompactNumber(tick, language)}
          formatY={(tick) => formatFractionPercent(tick, 0, language)}
          xLabel={text.axisRounds}
        />

        {series.map((entry, index) => {
          const survival = entry.result.ruinCurve.map((ruin) =>
            Math.max(0, 1 - ruin),
          );
          const halfLife = findHalfLifeRound(entry.result.ruinCurve);

          return (
            <g key={index} aria-label={entry.label}>
              <path
                d={buildLinePath(survival, x, y)}
                fill="none"
                stroke={entry.color}
                strokeWidth={index === 0 ? 2 : 1.75}
                strokeDasharray={entry.dash}
              />
              {halfLife !== null && (
                <g>
                  <line
                    x1={x(halfLife)}
                    x2={x(halfLife)}
                    y1={CHART_PADDING.top}
                    y2={CHART_HEIGHT - CHART_PADDING.bottom}
                    stroke={entry.color}
                    strokeWidth={1}
                    strokeDasharray="2 4"
                  />
                  <text
                    x={x(halfLife)}
                    y={CHART_HEIGHT - CHART_PADDING.bottom + 13}
                    textAnchor="middle"
                    fill={CHART_COLORS.text}
                    fontFamily="monospace"
                    fontSize={9}
                    className="fill-ink-muted"
                  >
                    {halfLife}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </ChartFrame>
  );
}

export default RuinCurveChart;
