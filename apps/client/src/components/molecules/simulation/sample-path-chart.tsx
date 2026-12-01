import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactCurrency, formatCompactNumber } from '@/lib/format';
import { useLanguage } from '@/i18n';
import { ChartAxes } from './chart-axes';
import { ChartFrame } from './chart-frame';
import {
  buildLinePath,
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  scaleLinear,
  ticks,
} from './chart-utils';

export interface SamplePathChartProps {
  result: SimulationResult;
}

export function SamplePathChart({ result }: SamplePathChartProps) {
  const { dict, language } = useLanguage();
  const { rounds, p10, p50, p90 } = result.percentiles;
  const text = dict.simulationSummary;
  const theoreticalPath = result.theoreticalPath;
  const lastRound = rounds[rounds.length - 1] ?? 1;

  let minWealth = 0;
  let maxWealth = 100;
  for (const value of p90) maxWealth = Math.max(maxWealth, value);
  for (const path of result.samplePaths) {
    for (const value of path.wealth) maxWealth = Math.max(maxWealth, value);
  }
  for (const value of theoreticalPath) {
    maxWealth = Math.max(maxWealth, value);
    minWealth = Math.min(minWealth, value);
  }

  const span = maxWealth - minWealth;
  const padding = span > 0 ? span * 0.05 : 1;
  const domainMin = minWealth < 0 ? minWealth - padding : 0;
  const domainMax = maxWealth + padding;

  const x = (round: number) =>
    scaleLinear(
      round,
      [0, lastRound],
      [CHART_PADDING.left, CHART_WIDTH - CHART_PADDING.right],
    );
  const y = (wealth: number) =>
    scaleLinear(
      wealth,
      [domainMin, domainMax],
      [CHART_HEIGHT - CHART_PADDING.bottom, CHART_PADDING.top],
    );

  const bandPath = [
    ...p10.map(
      (value, index) =>
        `${index === 0 ? 'M' : 'L'}${x(rounds[index])},${y(value)}`,
    ),
    ...p90.map((value, index) => `L${x(rounds[index])},${y(value)}`).reverse(),
    'Z',
  ].join(' ');

  const yTicks = ticks(domainMin, domainMax, 5);
  const xTicks = ticks(0, lastRound, 5);

  return (
    <ChartFrame
      title={text.chartTitle}
      description={text.chartDescription}
      legend={[
        { label: text.percentileBand, color: CHART_COLORS.band },
        { label: text.medianPath, color: CHART_COLORS.primary },
        { label: text.individualPaths, color: CHART_COLORS.gray },
        { label: text.theoreticalMean, color: CHART_COLORS.red },
      ]}
    >
      <svg
        role="img"
        aria-label={text.chartAriaLabel}
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>{text.chartAriaLabel}</title>
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={x}
          yForTick={y}
          formatX={(tick) => formatCompactNumber(tick, language)}
          formatY={(tick) => formatCompactCurrency(tick, language)}
          xLabel={text.axisRounds}
        />

        <path d={bandPath} fill={CHART_COLORS.band} />

        {result.samplePaths.map((path) => (
          <path
            key={path.index}
            d={buildLinePath(path.wealth, x, y)}
            fill="none"
            stroke={CHART_COLORS.gray}
            strokeWidth={0.8}
            strokeOpacity={0.55}
          />
        ))}

        <path
          d={buildLinePath(theoreticalPath, x, y)}
          fill="none"
          stroke={CHART_COLORS.red}
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />

        <path
          d={buildLinePath(p50, x, y)}
          fill="none"
          stroke={CHART_COLORS.primary}
          strokeWidth={2}
        />
      </svg>
    </ChartFrame>
  );
}

export default SamplePathChart;
