import type { HistogramBin } from './types';

export function mean(values: ArrayLike<number>): number {
  if (values.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < values.length; i += 1) sum += values[i];
  return sum / values.length;
}

export function quantileFromSorted(sorted: number[], q: number): number {
  if (sorted.length === 0) return 0;
  const position = (sorted.length - 1) * q;
  const base = Math.floor(position);
  const rest = position - base;
  const next = sorted[base + 1] ?? sorted[base];
  return sorted[base] + (next - sorted[base]) * rest;
}

export function quantile(values: number[], q: number): number {
  return quantileFromSorted([...values].sort((a, b) => a - b), q);
}

export function buildHistogram(values: number[], binCount = 40): HistogramBin[] {
  let max = 0;
  for (const value of values) {
    if (value > max) max = value;
  }
  if (max <= 0) max = 1;

  const width = max / binCount;
  const bins: HistogramBin[] = Array.from({ length: binCount }, (_, index) => ({
    start: index * width,
    end: (index + 1) * width,
    count: 0,
  }));

  for (const value of values) {
    const index = Math.min(
      binCount - 1,
      Math.max(0, Math.floor((value / max) * binCount)),
    );
    bins[index].count += 1;
  }

  return bins;
}
