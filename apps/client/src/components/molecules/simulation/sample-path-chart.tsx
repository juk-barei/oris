import { useState } from 'react';
import type { SimulationResult } from '@/lib/simulation/types';
import { formatCompactCurrency, formatCompactNumber } from '@/lib/format';
import { useLanguage } from '@/i18n';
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

export interface SamplePathChartProps {
  result: SimulationResult;
}

export function SamplePathChart({ result }: SamplePathChartProps) {
  const { dict, language } = useLanguage();
  const [activeRound, setActiveRound] = useState<number | null>(null);
  const { rounds, p10, p50, p90 } = result.percentiles;
  const text = dict.simulationSummary;
  const theoreticalPath = result.theoreticalPath;
  const lastRound = rounds[rounds.length - 1] ?? 1;

  let minWealth = 0;
  let maxWealth = Math.max(100, result.params.bankroll);
  for (const value of p90) maxWealth = Math.max(maxWealth, value);
  for (const path of result.samplePaths) {
    for (const value of path.wealth) maxWealth = Math.max(maxWealth, value);
  }
  for (const value of theoreticalPath) {
    maxWealth = Math.max(maxWealth, value);
    minWealth = Math.min(minWealth, value);
  }

  const span = maxWealth - minWealth;
  const padding = span > 0 ? span * 0.05 : 1;
  const domainMin = minWealth < 0 ? minWealth - padding : 0;
  const domainMax = maxWealth + padding;

  const x = (round: number) =>
    scaleLinear(
      round,
      [0, lastRound],
      [CHART_PADDING.left, CHART_WIDTH - CHART_PADDING.right],
    );
  const y = (wealth: number) =>
    scaleLinear(
      wealth,
      [domainMin, domainMax],
      [CHART_HEIGHT - CHART_PADDING.bottom, CHART_PADDING.top],
    );

  const bandPath = [
    ...p10.map(
      (value, index) =>
        `${index === 0 ? 'M' : 'L'}${x(rounds[index])},${y(value)}`,
    ),
    ...p90.map((value, index) => `L${x(rounds[index])},${y(value)}`).reverse(),
    'Z',
  ].join(' ');

  const yTicks = ticks(domainMin, domainMax, 5);
  const xTicks = ticks(0, lastRound, 5);

  return (
    <ChartFrame
      title={text.chartTitle}
      description={text.chartDescription}
      legend={[
        { label: text.percentileBand, color: CHART_COLORS.band },
        { label: text.medianPath, color: CHART_COLORS.primary },
        { label: text.individualPaths, color: CHART_COLORS.gray },
        { label: text.theoreticalMean, color: CHART_COLORS.red },
      ]}
    >
      <svg
        role="img"
        aria-label={text.chartAriaLabel}
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-auto w-full"
      >
        <title>{text.chartAriaLabel}</title>
        <ChartAxes
          xTicks={xTicks}
          yTicks={yTicks}
          xForTick={x}
          yForTick={y}
          formatX={(tick) => formatCompactNumber(tick, language)}
          formatY={(tick) => formatCompactCurrency(tick, language)}
          xLabel={text.roundNumber}
        />

        <text
          x={CHART_PADDING.left}
          y={12}
          className="fill-ink-muted"
          fontSize={12}
        >
          {text.bankrollAxis}
        </text>

        <path d={bandPath} fill={CHART_COLORS.band} />
        {[
          {
            value: result.params.bankroll,
            label: text.startingBankrollReference,
          },
          { value: 0, label: text.absoluteRuin },
        ].map(({ value, label }) => (
          <g key={label}>
            <line
              x1={CHART_PADDING.left}
              x2={CHART_WIDTH - CHART_PADDING.right}
              y1={y(value)}
              y2={y(value)}
              stroke={CHART_COLORS.text}
              strokeDasharray="3 3"
            />
            <text
              x={CHART_WIDTH - CHART_PADDING.right}
              y={y(value) - 4}
              textAnchor="end"
              className="fill-ink-muted"
              fontSize={10}
            >
              {label}
            </text>
          </g>
        ))}

        {result.samplePaths.slice(0, 5).map((path, index) => (
          <path
            key={path.index}
            d={buildLinePath(path.wealth, x, y)}
            fill="none"
            stroke={
              ['#374151', '#6b7280', '#111827', '#9ca3af', '#4b5563'][index]
            }
            aria-label={`${text.individualPaths} ${index + 1}`}
            strokeWidth={0.8}
            strokeOpacity={0.85}
          />
        ))}

        <path
          d={buildLinePath(theoreticalPath, x, y)}
          fill="none"
          stroke={CHART_COLORS.red}
          strokeWidth={1.5}
          strokeDasharray="5 4"
        />

        <path
          d={buildLinePath(p50, x, y)}
          fill="none"
          stroke={CHART_COLORS.primary}
          strokeWidth={2}
        />
        <rect
          x={CHART_PADDING.left}
          y={CHART_PADDING.top}
          width={CHART_WIDTH - CHART_PADDING.left - CHART_PADDING.right}
          height={CHART_HEIGHT - CHART_PADDING.top - CHART_PADDING.bottom}
          fill="transparent"
          tabIndex={0}
          role="slider"
          aria-label={text.roundNumber}
          aria-valuemin={0}
          aria-valuemax={lastRound}
          aria-valuenow={activeRound ?? 0}
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            setActiveRound(
              Math.max(
                0,
                Math.min(
                  lastRound,
                  Math.round(
                    ((event.clientX - bounds.left) / bounds.width) * lastRound,
                  ),
                ),
              ),
            );
          }}
          onPointerLeave={() => setActiveRound(null)}
          onFocus={() => setActiveRound(0)}
          onBlur={() => setActiveRound(null)}
          onKeyDown={(event) => {
            if (
              ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)
            ) {
              event.preventDefault();
              setActiveRound(
                event.key === 'Home'
                  ? 0
                  : event.key === 'End'
                    ? lastRound
                    : Math.max(
                        0,
                        Math.min(
                          lastRound,
                          (activeRound ?? 0) +
                            (event.key === 'ArrowRight' ? 1 : -1),
                        ),
                      ),
              );
            }
          }}
        />
      </svg>
      {activeRound !== null && (
        <div
          role="tooltip"
          className="border border-line bg-surface p-2 text-xs"
        >
          <span>{text.roundNumber}: </span>
          <span className="font-mono">{activeRound}</span>
          {result.samplePaths.slice(0, 5).map((path, index) => (
            <div key={path.index}>
              <span>
                {text.individualPaths} {index + 1}:{' '}
              </span>
              <span className="font-mono">
                {formatCompactCurrency(path.wealth[activeRound], language)}
              </span>
            </div>
          ))}
        </div>
      )}
    </ChartFrame>
  );
}

export default SamplePathChart;
