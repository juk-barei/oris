import { useId, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import type { SimulationResult } from '@/lib/simulation/types';
import {
  formatCompactNumber,
  formatSignedFractionPercent,
} from '@/lib/simulation/format';
import { en } from '@/i18n';
import { ChartAxes } from './chart-axes';
import { ChartFrame } from './chart-frame';
import {
  buildLinePath,
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  nearestIndexAtX,
  scaleLinear,
  ticks,
} from './chart-utils';

export interface ConvergenceChartProps {
  result: SimulationResult;
}

const PLOT_RIGHT = CHART_WIDTH - CHART_PADDING.right;
const PLOT_BOTTOM = CHART_HEIGHT - CHART_PADDING.bottom;

export function ConvergenceChart({ result }: ConvergenceChartProps) {
  const text = en.simulationSummary;
  const captionId = useId();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const values = result.convergence;
  const theoretical = result.theoretical.netPerUnit;
  const hasValues = values.length > 0;

  let min = Math.min(0, theoretical);
  let max = Math.max(0, theoretical);
  for (const value of values) {
    if (!Number.isFinite(value)) continue;
    min = Math.min(min, value);
    max = Math.max(max, value);
  }

  const span = max - min;
  const padding =
    span > 0 ? span * 0.15 : Math.max(0.0005, Math.abs(min) * 0.5);
  const domainMin = min - padding;
  const domainMax = max + padding;
  const lastIndex = Math.max(0, values.length - 1);
  const lastRound = Math.max(1, values.length);

  const x = (index: number) =>
    scaleLinear(index, [0, lastIndex], [CHART_PADDING.left, PLOT_RIGHT]);
  const y = (value: number) =>
    scaleLinear(
      value,
      [domainMin, domainMax],
      [PLOT_BOTTOM, CHART_PADDING.top],
    );

  const yTicks = ticks(domainMin, domainMax, 5);
  const xTicks = ticks(1, lastRound, 5);

  const activeIndex =
    hoveredIndex !== null && hoveredIndex >= 0 && hoveredIndex < values.length
      ? hoveredIndex
      : null;
  const activeRound = activeIndex !== null ? activeIndex + 1 : null;
  const activeValue = activeIndex !== null ? values[activeIndex] : null;

  const updateFromPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!hasValues) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const viewX =
      rect.width > 0
        ? ((event.clientX - rect.left) / rect.width) * CHART_WIDTH
        : event.nativeEvent.offsetX;
    setHoveredIndex(
      nearestIndexAtX(viewX, CHART_PADDING.left, PLOT_RIGHT, values.length),
    );
  };

  const handleKeyDown = (event: ReactKeyboardEvent<SVGSVGElement>) => {
    if (!hasValues) return;
    const { key } = event;
    if (
      key !== 'ArrowLeft' &&
      key !== 'ArrowRight' &&
      key !== 'Home' &&
      key !== 'End' &&
      key !== 'Escape'
    ) {
      return;
    }

    event.preventDefault();
    if (key === 'Escape') {
      setHoveredIndex(null);
      return;
    }

    setHoveredIndex((current) => {
      const base = current ?? lastIndex;
      if (key === 'Home') return 0;
      if (key === 'End') return lastIndex;
      if (key === 'ArrowLeft') return Math.max(0, base - 1);
      return Math.min(lastIndex, base + 1);
    });
  };

  const crosshairX = activeIndex !== null ? x(activeIndex) : 0;
  const tooltipFlips = crosshairX > (CHART_PADDING.left + PLOT_RIGHT) / 2;

  return (
    <ChartFrame
      title={text.convergenceTitle}
      description={text.convergenceDescription}
      legend={[
        {
          label: text.convergenceLegendEmpirical,
          color: CHART_COLORS.primary,
        },
        {
          label: text.convergenceLegendTheoretical,
          color: CHART_COLORS.red,
        },
      ]}
    >
      <div className="relative">
        <svg
          role="img"
          aria-label={text.convergenceAriaLabel}
          aria-describedby={captionId}
          tabIndex={hasValues ? 0 : -1}
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="h-auto w-full touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          onPointerMove={updateFromPointer}
          onPointerLeave={() => setHoveredIndex(null)}
          onFocus={() => setHoveredIndex((current) => current ?? lastIndex)}
          onBlur={() => setHoveredIndex(null)}
          onKeyDown={handleKeyDown}
        >
          <title>{text.convergenceAriaLabel}</title>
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
            x2={PLOT_RIGHT}
            y1={y(theoretical)}
            y2={y(theoretical)}
            stroke={CHART_COLORS.red}
            strokeWidth={1.5}
            strokeDasharray="5 4"
          />

          {hasValues && (
            <path
              d={buildLinePath(values, x, y)}
              fill="none"
              stroke={CHART_COLORS.primary}
              strokeWidth={2}
            />
          )}

          {activeValue !== null && activeIndex !== null && (
            <g aria-hidden="true">
              <line
                x1={crosshairX}
                x2={crosshairX}
                y1={CHART_PADDING.top}
                y2={PLOT_BOTTOM}
                stroke={CHART_COLORS.text}
                strokeWidth={1}
                strokeDasharray="2 3"
              />
              <circle
                cx={crosshairX}
                cy={y(theoretical)}
                r={3}
                fill={CHART_COLORS.red}
              />
              <circle
                cx={crosshairX}
                cy={y(activeValue)}
                r={3.5}
                fill={CHART_COLORS.primary}
              />
            </g>
          )}
        </svg>

        {activeIndex !== null &&
          activeRound !== null &&
          activeValue !== null && (
            <div
              role="status"
              aria-live="polite"
              data-slot="convergence-tooltip"
              className="pointer-events-none absolute top-0 z-10 min-w-40 rounded-sm border border-line bg-surface px-3 py-2 text-[11px]"
              style={{
                left: `${(crosshairX / CHART_WIDTH) * 100}%`,
                transform: tooltipFlips
                  ? 'translateX(calc(-100% - 8px))'
                  : 'translateX(8px)',
              }}
            >
              <p className="font-semibold text-ink">
                {text.convergenceRound}{' '}
                <span className="font-mono tabular-nums">
                  {activeRound.toLocaleString('en-US')}
                </span>
              </p>
              <dl className="mt-1 space-y-0.5 text-ink-muted">
                <div className="flex justify-between gap-4">
                  <dt>{text.convergenceTheoreticalReturn}</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {formatSignedFractionPercent(theoretical)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>{text.convergenceEmpiricalReturn}</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {formatSignedFractionPercent(activeValue)}
                  </dd>
                </div>
              </dl>
            </div>
          )}
      </div>

      <p
        id={captionId}
        className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-ink-muted"
      >
        {text.convergenceCaption}
      </p>
    </ChartFrame>
  );
}

export default ConvergenceChart;
