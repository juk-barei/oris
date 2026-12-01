import { useId, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import type { SimulationResult } from '@/lib/simulation/types';
import {
  formatCompactNumber,
  formatCount,
  formatSignedFractionPercent,
} from '@/lib/format';
import { useLanguage } from '@/i18n';
import { ChartAxes } from './chart-axes';
import { ChartFrame } from './chart-frame';
import {
  buildLinePath,
  CHART_COLORS,
  CHART_HEIGHT,
  CHART_PADDING,
  CHART_WIDTH,
  getVariantColor,
  nearestIndexAtX,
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

const PLOT_RIGHT = CHART_WIDTH - CHART_PADDING.right;
const PLOT_BOTTOM = CHART_HEIGHT - CHART_PADDING.bottom;

export function ConvergenceChart({
  result,
  variantLabel,
  comparisons,
}: ConvergenceChartProps) {
  const { dict, language } = useLanguage();
  const text = dict.simulationSummary;
  const captionId = useId();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const hasComparisons = Boolean(comparisons && comparisons.length > 0);
  const series: ConvergenceSeries[] = [
    {
      result,
      label: hasComparisons
        ? (variantLabel ?? text.selectedVariant)
        : text.convergenceLegendEmpirical,
      color: getVariantColor(0),
    },
    ...(comparisons ?? []).map((comparison, index) => ({
      result: comparison.result,
      label: comparison.label,
      color: comparison.color ?? getVariantColor(index + 1),
      dash: '5 3',
    })),
  ];

  let min = Math.min(0, result.theoretical.netPerUnit);
  let max = Math.max(0, result.theoretical.netPerUnit);
  let lastRound = Math.max(1, result.convergence.length);

  for (const entry of series) {
    const theoretical = entry.result.theoretical.netPerUnit;
    min = Math.min(min, theoretical);
    max = Math.max(max, theoretical);
    lastRound = Math.max(lastRound, entry.result.convergence.length);
    for (const value of entry.result.convergence) {
      if (!Number.isFinite(value)) continue;
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  }

  const span = max - min;
  const padding =
    span > 0 ? span * 0.15 : Math.max(0.0005, Math.abs(min) * 0.5);
  const domainMin = min - padding;
  const domainMax = max + padding;
  const lastIndex = Math.max(0, lastRound - 1);
  const primaryLastIndex = Math.max(0, result.convergence.length - 1);

  const x = (index: number) =>
    scaleLinear(index, [0, lastIndex], [CHART_PADDING.left, PLOT_RIGHT]);
  const y = (value: number) =>
    scaleLinear(
      value,
      [domainMin, domainMax],
      [PLOT_BOTTOM, CHART_PADDING.top],
    );

  const yTicks = ticks(domainMin, domainMax, 5);
  const xTicks = lastRound > 1 ? ticks(1, lastRound, 5) : [1];

  const values = result.convergence;
  const theoretical = result.theoretical.netPerUnit;
  const hasValues = values.length > 0;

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
      const base = current ?? primaryLastIndex;
      if (key === 'Home') return 0;
      if (key === 'End') return primaryLastIndex;
      if (key === 'ArrowLeft') return Math.max(0, base - 1);
      return Math.min(primaryLastIndex, base + 1);
    });
  };

  const crosshairX = activeIndex !== null ? x(activeIndex) : 0;
  const tooltipFlips = crosshairX > (CHART_PADDING.left + PLOT_RIGHT) / 2;

  const legend = hasComparisons
    ? series.map((entry) => ({ label: entry.label, color: entry.color }))
    : [
        {
          label: text.convergenceLegendEmpirical,
          color: CHART_COLORS.primary,
        },
        {
          label: text.convergenceLegendTheoretical,
          color: CHART_COLORS.red,
        },
      ];

  return (
    <ChartFrame
      title={text.convergenceTitle}
      description={text.convergenceDescription}
      legend={legend}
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
          onFocus={() =>
            setHoveredIndex((current) => current ?? primaryLastIndex)
          }
          onBlur={() => setHoveredIndex(null)}
          onKeyDown={handleKeyDown}
        >
          <title>{text.convergenceAriaLabel}</title>
          <ChartAxes
            xTicks={xTicks}
            yTicks={yTicks}
            xForTick={(tick) => x(tick - 1)}
            yForTick={y}
            formatX={(tick) => formatCompactNumber(tick, language)}
            formatY={(tick) => formatSignedFractionPercent(tick, 2, language)}
            xLabel={text.axisRounds}
          />

          {series.map((entry, index) => {
            const entryTheoretical = entry.result.theoretical.netPerUnit;
            const theoreticalColor = hasComparisons
              ? entry.color
              : CHART_COLORS.red;

            return (
              <g key={`${entry.label}-${index}`} aria-label={entry.label}>
                <line
                  x1={CHART_PADDING.left}
                  x2={PLOT_RIGHT}
                  y1={y(entryTheoretical)}
                  y2={y(entryTheoretical)}
                  stroke={theoreticalColor}
                  strokeWidth={hasComparisons ? 1 : 1.5}
                  strokeOpacity={hasComparisons ? 0.55 : 1}
                  strokeDasharray="5 4"
                />

                {entry.result.convergence.length > 0 && (
                  <path
                    d={buildLinePath(entry.result.convergence, x, y)}
                    fill="none"
                    stroke={entry.color}
                    strokeWidth={index === 0 ? 2 : 1.75}
                    strokeDasharray={entry.dash}
                  />
                )}
              </g>
            );
          })}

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
              {series.map((entry, index) => {
                const value = entry.result.convergence[activeIndex];
                if (value === undefined) return null;
                return (
                  <circle
                    key={`dot-${entry.label}-${index}`}
                    cx={crosshairX}
                    cy={y(value)}
                    r={index === 0 ? 3.5 : 3}
                    fill={entry.color}
                  />
                );
              })}
              <circle
                cx={crosshairX}
                cy={y(theoretical)}
                r={3}
                fill={hasComparisons ? getVariantColor(0) : CHART_COLORS.red}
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
                  {formatCount(activeRound, language)}
                </span>
              </p>
              <dl className="mt-1 space-y-0.5 text-ink-muted">
                <div className="flex justify-between gap-4">
                  <dt>{text.convergenceTheoreticalReturn}</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {formatSignedFractionPercent(theoretical, 2, language)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>{text.convergenceEmpiricalReturn}</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {formatSignedFractionPercent(activeValue, 2, language)}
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
