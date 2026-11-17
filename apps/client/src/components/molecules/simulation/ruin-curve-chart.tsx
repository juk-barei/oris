import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactNumber } from '@/lib/simulation/format';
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

export interface RuinCurveChartProps {
  result: SimulationResult;
}

export function RuinCurveChart({ result }: RuinCurveChartProps) {
  const survival = result.ruinCurve.map((ruin) => Math.max(0, 1 - ruin));
  const lastRound = Math.max(1, survival.length - 1);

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

  return (
    <ChartFrame
      title="Survival curve"
      description="Share of simulated players who still have at least their next wager available."
      legend={[{ label: 'Players not ruined', color: CHART_COLORS.primary }]}
    >
      <svg
        role="img"
        aria-label="Share of players surviving over time"
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>Share of players surviving over time</title>
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={x}
          yForTick={y}
          formatX={formatCompactNumber}
          formatY={(tick) => `${Math.round(tick * 100)}%`}
          xLabel="rounds"
        />

        <path
          d={buildLinePath(survival, x, y)}
          fill="none"
          stroke={CHART_COLORS.primary}
          strokeWidth={2}
        />
      </svg>
    </ChartFrame>
  );
}

export default RuinCurveChart;
