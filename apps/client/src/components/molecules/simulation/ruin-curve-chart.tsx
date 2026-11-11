import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactNumber } from '@/lib/simulation/format';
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
    scaleLinear(index, [0, lastRound], [
      CHART_PADDING.left,
      CHART_WIDTH - CHART_PADDING.right,
    ]);
  const y = (value: number) =>
    scaleLinear(value, [0, 1], [
      CHART_HEIGHT - CHART_PADDING.bottom,
      CHART_PADDING.top,
    ]);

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
              {Math.round(tick * 100)}%
            </text>
          </g>
        ))}

        {xTicks.map((tick) => (
          <text
            key={`x-${tick}`}
            x={x(tick)}
            y={CHART_HEIGHT - 12}
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize={12}
          >
            {formatCompactNumber(tick)}
          </text>
        ))}

        <path
          d={buildLinePath(survival, x, y)}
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

export default RuinCurveChart;
