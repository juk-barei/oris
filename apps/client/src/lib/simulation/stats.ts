import type { HistogramBin } from './types';

export function quantileFromSorted(sorted: number[], q: number): number {
  if (sorted.length === 0) return 0;
  const position = (sorted.length - 1) * q;
  const base = Math.floor(position);
  const rest = position - base;
  const next = sorted[base + 1] ?? sorted[base];
  return sorted[base] + (next - sorted[base]) * rest;
}

/**
 * Bins survivor final bankrolls. The highest bin collects the right tail above
 * the 99th percentile so one outlier cannot flatten the rest of the chart.
 */
export function buildTerminalWealthBins(
  values: number[],
  binCount = 40,
): HistogramBin[] {
  if (values.length === 0) return [];

  const sorted = [...values].sort((a, b) => a - b);
  const max = sorted[sorted.length - 1];

  if (max <= 0) {
    return [{ start: 0, end: 0, count: values.length, overflow: false }];
  }

  const quantileCap = quantileFromSorted(sorted, 0.99);
  const cap = quantileCap > 0 ? quantileCap : max;
  const regularBinCount = Math.max(1, binCount - 1);
  const width = cap / regularBinCount;
  const bins: HistogramBin[] = Array.from(
    { length: regularBinCount },
    (_, index) => ({
      start: index * width,
      end: (index + 1) * width,
      count: 0,
      overflow: false,
    }),
  );
  let overflowCount = 0;

  for (const value of values) {
    if (value >= cap) {
      overflowCount += 1;
      continue;
    }
    const index = Math.min(
      regularBinCount - 1,
      Math.max(0, Math.floor(value / width)),
    );
    bins[index].count += 1;
  }

  bins.push({
    start: cap,
    end: Math.max(max, cap),
    count: overflowCount,
    overflow: true,
  });

  return bins;
}
