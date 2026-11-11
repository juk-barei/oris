import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactNumber, formatSignedRate } from '@/lib/simulation/format';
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
    scaleLinear(index + 1, [1, lastRound], [
      CHART_PADDING.left,
      CHART_WIDTH - CHART_PADDING.right,
    ]);
  const y = (value: number) =>
    scaleLinear(value, [domainMin, domainMax], [
      CHART_HEIGHT - CHART_PADDING.bottom,
      CHART_PADDING.top,
    ]);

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
        {yTicks.map((tick) => (
          <g key={`y-${tick}`}>
            <line
              x1={CHART_PADDING.left}
              x2={CHART_WIDTH - CHART_PADDING.right}
              y1={y(tick)}
              y2={y(tick)}
              stroke={CHART_COLORS.grid}
              strokeWidth={1}
            />
            <text
              x={CHART_PADDING.left - 8}
              y={y(tick) + 3}
              textAnchor="end"
              className="fill-ink-muted font-mono"
              fontSize={12}
            >
              {formatSignedRate(tick)}
            </text>
          </g>
        ))}

        {xTicks.map((tick) => (
          <text
            key={`x-${tick}`}
            x={x(tick - 1)}
            y={CHART_HEIGHT - 12}
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize={12}
          >
            {formatCompactNumber(tick)}
          </text>
        ))}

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

        <line
          x1={CHART_PADDING.left}
          x2={CHART_WIDTH - CHART_PADDING.right}
          y1={CHART_HEIGHT - CHART_PADDING.bottom}
          y2={CHART_HEIGHT - CHART_PADDING.bottom}
          stroke={CHART_COLORS.text}
          strokeWidth={1}
        />
        <line
          x1={CHART_PADDING.left}
          x2={CHART_PADDING.left}
          y1={CHART_PADDING.top}
          y2={CHART_HEIGHT - CHART_PADDING.bottom}
          stroke={CHART_COLORS.text}
          strokeWidth={1}
        />
        <text
          x={CHART_WIDTH - CHART_PADDING.right}
          y={CHART_HEIGHT - 1}
          textAnchor="end"
          className="fill-ink-muted"
          fontSize={12}
        >
          rounds
        </text>
      </svg>
    </ChartFrame>
  );
}

export default ConvergenceChart;
