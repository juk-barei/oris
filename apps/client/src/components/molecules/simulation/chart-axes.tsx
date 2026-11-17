import {
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
} from './chart-utils';

export interface ChartAxesProps {
  xTicks: number[];
  yTicks: number[];
  xForTick: (tick: number) => number;
  yForTick: (tick: number) => number;
  formatX: (tick: number) => string;
  formatY: (tick: number) => string;
  xLabel: string;
}

/**
 * Shared grid and axis marks for the flat SVG charts. Each chart supplies its
 * scales and formatters; the visual language lives here once.
 */
export function ChartAxes({
  xTicks,
  yTicks,
  xForTick,
  yForTick,
  formatX,
  formatY,
  xLabel,
}: ChartAxesProps) {
  return (
    <>
      {yTicks.map((tick) => (
        <g key={`y-${tick}`}>
          <line
            x1={CHART_PADDING.left}
            x2={CHART_WIDTH - CHART_PADDING.right}
            y1={yForTick(tick)}
            y2={yForTick(tick)}
            stroke={CHART_COLORS.grid}
            strokeWidth={1}
          />
          <text
            x={CHART_PADDING.left - 8}
            y={yForTick(tick) + 3}
            textAnchor="end"
            className="fill-ink-muted font-mono"
            fontSize={12}
          >
            {formatY(tick)}
          </text>
        </g>
      ))}

      {xTicks.map((tick) => (
        <text
          key={`x-${tick}`}
          x={xForTick(tick)}
          y={CHART_HEIGHT - 12}
          textAnchor="middle"
          className="fill-ink-muted font-mono"
          fontSize={12}
        >
          {formatX(tick)}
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
        {xLabel}
      </text>
    </>
  );
}

export default ChartAxes;
