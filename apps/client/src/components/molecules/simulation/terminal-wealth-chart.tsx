import type { SimulationResult } from '@/lib/simulation/types';
import {
  formatCompactCurrency,
  formatCompactNumber,
} from '@/lib/simulation/format';
import { ChartAxes } from './chart-axes';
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
    scaleLinear(
      wealth,
      [0, maxWealth],
      [CHART_PADDING.left, CHART_WIDTH - CHART_PADDING.right],
    );
  const y = (count: number) =>
    scaleLinear(
      count,
      [0, maxCount],
      [CHART_HEIGHT - CHART_PADDING.bottom, CHART_PADDING.top],
    );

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
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={x}
          yForTick={y}
          formatX={formatCompactCurrency}
          formatY={formatCompactNumber}
          xLabel="bankroll"
        />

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
      </svg>
    </ChartFrame>
  );
}

export default TerminalWealthChart;
