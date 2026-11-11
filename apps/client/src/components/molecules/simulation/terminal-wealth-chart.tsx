import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactCurrency, formatCompactNumber } from '@/lib/simulation/format';
import { ChartFrame } from './chart-frame';
import {
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  scaleLinear,
  ticks,
} from './chart-utils';

export interface TerminalWealthChartProps {
  result: SimulationResult;
}

export function TerminalWealthChart({ result }: TerminalWealthChartProps) {
  const bins = result.terminalHistogram;
  const maxWealth = bins[bins.length - 1]?.end ?? 1;
  const maxCount = Math.max(1, ...bins.map((bin) => bin.count));

  const x = (wealth: number) =>
    scaleLinear(wealth, [0, maxWealth], [
      CHART_PADDING.left,
      CHART_WIDTH - CHART_PADDING.right,
    ]);
  const y = (count: number) =>
    scaleLinear(count, [0, maxCount], [
      CHART_HEIGHT - CHART_PADDING.bottom,
      CHART_PADDING.top,
    ]);

  const yTicks = ticks(0, maxCount, 4);
  const xTicks = ticks(0, maxWealth, 5);

  return (
    <ChartFrame
      title="Terminal wealth distribution"
      description="Where players end up after the full horizon. The first bin is ruin."
      legend={[
        { label: 'Ruin bin', color: CHART_COLORS.red },
        { label: 'Other outcomes', color: CHART_COLORS.primary },
      ]}
    >
      <svg
        role="img"
        aria-label="Histogram of final bankrolls"
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>Histogram of final bankrolls</title>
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
              {formatCompactNumber(tick)}
            </text>
          </g>
        ))}

        {bins.map((bin, index) => {
          const barWidth = Math.max(1, x(bin.end) - x(bin.start) - 1);
          const barHeight = y(0) - y(bin.count);
          return (
            <rect
              key={`${bin.start}-${index}`}
              x={x(bin.start) + 0.5}
              y={y(bin.count)}
              width={barWidth}
              height={barHeight}
              fill={index === 0 ? CHART_COLORS.red : CHART_COLORS.primary}
              fillOpacity={index === 0 ? 0.9 : 0.75}
            />
          );
        })}

        {xTicks.map((tick) => (
          <text
            key={`x-${tick}`}
            x={x(tick)}
            y={CHART_HEIGHT - 12}
            textAnchor="middle"
            className="fill-ink-muted font-mono"
            fontSize={12}
          >
            {formatCompactCurrency(tick)}
          </text>
        ))}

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
          bankroll
        </text>
      </svg>
    </ChartFrame>
  );
}

export default TerminalWealthChart;
