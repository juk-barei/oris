import type { SimulationResult } from '@/lib/simulation/types';
import {
  formatCompactCurrency,
  formatCompactNumber,
} from '@/lib/simulation/format';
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
  const { rounds, p10, p50, p90 } = result.percentiles;
  const lastRound = rounds[rounds.length - 1] ?? 1;
  const maxWealth = Math.max(
    100,
    ...p90,
    ...result.samplePaths.flatMap((path) => path.wealth),
  );

  const x = (round: number) =>
    scaleLinear(
      round,
      [0, lastRound],
      [CHART_PADDING.left, CHART_WIDTH - CHART_PADDING.right],
    );
  const y = (wealth: number) =>
    scaleLinear(
      wealth,
      [0, maxWealth],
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

  const yTicks = ticks(0, maxWealth, 5);
  const xTicks = ticks(0, lastRound, 5);

  return (
    <ChartFrame
      title="Sample bankroll paths"
      description="The shaded band is the 10th–90th percentile; the solid line is the median."
      legend={[
        { label: '10th–90th percentile', color: CHART_COLORS.band },
        { label: 'Median path', color: CHART_COLORS.primary },
        { label: 'Individual paths', color: CHART_COLORS.gray },
      ]}
    >
      <svg
        role="img"
        aria-label="Simulated bankroll paths over time"
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>Simulated bankroll paths over time</title>
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={x}
          yForTick={y}
          formatX={formatCompactNumber}
          formatY={formatCompactCurrency}
          xLabel="rounds"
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
