import type { SimulationResult } from '@/lib/simulation/types';
import {
  formatCompactNumber,
  formatSignedFractionPercent,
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

export interface ConvergenceChartProps {
  result: SimulationResult;
}

export function ConvergenceChart({ result }: ConvergenceChartProps) {
  const values = result.convergence;
  const theoretical = result.theoretical.netPerUnit;
  const min = Math.min(0, theoretical, ...values);
  const max = Math.max(0, theoretical, ...values);
  const padding = Math.max(0.0005, (max - min) * 0.15);
  const domainMin = min - padding;
  const domainMax = max + padding;
  const lastRound = Math.max(1, values.length);

  const x = (index: number) =>
    scaleLinear(
      index + 1,
      [1, lastRound],
      [CHART_PADDING.left, CHART_WIDTH - CHART_PADDING.right],
    );
  const y = (value: number) =>
    scaleLinear(
      value,
      [domainMin, domainMax],
      [CHART_HEIGHT - CHART_PADDING.bottom, CHART_PADDING.top],
    );

  const yTicks = ticks(domainMin, domainMax, 5);
  const xTicks = ticks(1, lastRound, 5);

  return (
    <ChartFrame
      title="Convergence to expected value"
      description="Cumulative net return per dollar staked versus the theoretical edge."
      legend={[
        { label: 'Empirical return', color: CHART_COLORS.primary },
        { label: 'Theoretical edge', color: CHART_COLORS.red },
      ]}
    >
      <svg
        role="img"
        aria-label="Convergence of empirical return to the theoretical edge"
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>Convergence of empirical return to the theoretical edge</title>
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={(tick) => x(tick - 1)}
          yForTick={y}
          formatX={formatCompactNumber}
          formatY={formatSignedFractionPercent}
          xLabel="rounds"
        />

        <line
          x1={CHART_PADDING.left}
          x2={CHART_WIDTH - CHART_PADDING.right}
          y1={y(theoretical)}
          y2={y(theoretical)}
          stroke={CHART_COLORS.red}
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />

        <path
          d={buildLinePath(values, x, y)}
          fill="none"
          stroke={CHART_COLORS.primary}
          strokeWidth={2}
        />
      </svg>
    </ChartFrame>
  );
}

export default ConvergenceChart;
