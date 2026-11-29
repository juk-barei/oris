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
  getVariantColor,
  scaleLinear,
  ticks,
} from './chart-utils';

interface ConvergenceSeries {
  result: SimulationResult;
  label: string;
  color: string;
  dash?: string;
}

export interface ConvergenceChartProps {
  result: SimulationResult;
  variantLabel?: string;
  comparisons?: Array<{
    result: SimulationResult;
    label: string;
    color?: string;
  }>;
}

export function ConvergenceChart({
  result,
  variantLabel,
  comparisons,
}: ConvergenceChartProps) {
  const hasComparisons = Boolean(comparisons && comparisons.length > 0);
  const series: ConvergenceSeries[] = [
    {
      result,
      label: hasComparisons
        ? (variantLabel ?? 'Selected variant')
        : 'Empirical return',
      color: getVariantColor(0),
    },
    ...(comparisons ?? []).map((comparison, index) => ({
      result: comparison.result,
      label: comparison.label,
      color: comparison.color ?? getVariantColor(index + 1),
      dash: '5 3',
    })),
  ];

  let min = 0;
  let max = 0;
  let lastRound = 1;

  for (const entry of series) {
    const theoretical = entry.result.theoretical.netPerUnit;
    min = Math.min(min, theoretical);
    max = Math.max(max, theoretical);
    lastRound = Math.max(lastRound, entry.result.convergence.length);
    for (const value of entry.result.convergence) {
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  }

  const padding = Math.max(0.0005, (max - min) * 0.15);
  const domainMin = min - padding;
  const domainMax = max + padding;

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

  const legend = hasComparisons
    ? series.map((entry) => ({ label: entry.label, color: entry.color }))
    : [
        { label: 'Empirical return', color: CHART_COLORS.primary },
        { label: 'Theoretical edge', color: CHART_COLORS.red },
      ];

  return (
    <ChartFrame
      title="Convergence to expected value"
      description="Cumulative net return per dollar staked versus the theoretical edge."
      legend={legend}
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

        {series.map((entry, index) => {
          const theoretical = entry.result.theoretical.netPerUnit;
          const theoreticalColor = hasComparisons
            ? entry.color
            : CHART_COLORS.red;

          return (
            <g key={index} aria-label={entry.label}>
              <line
                x1={CHART_PADDING.left}
                x2={CHART_WIDTH - CHART_PADDING.right}
                y1={y(theoretical)}
                y2={y(theoretical)}
                stroke={theoreticalColor}
                strokeWidth={hasComparisons ? 1 : 1.5}
                strokeOpacity={hasComparisons ? 0.55 : 1}
                strokeDasharray="5 4"
              />

              <path
                d={buildLinePath(entry.result.convergence, x, y)}
                fill="none"
                stroke={entry.color}
                strokeWidth={index === 0 ? 2 : 1.75}
                strokeDasharray={entry.dash}
              />
            </g>
          );
        })}
      </svg>
    </ChartFrame>
  );
}

export default ConvergenceChart;
