export const CHART_WIDTH = 720;
export const CHART_HEIGHT = 260;
export const CHART_PADDING = {
  top: 16,
  right: 20,
  bottom: 36,
  left: 64,
};

export function scaleLinear(
  value: number,
  domain: [number, number],
  range: [number, number],
): number {
  const [domainMin, domainMax] = domain;
  const [rangeMin, rangeMax] = range;
  if (domainMax === domainMin) return rangeMin;
  return (
    rangeMin +
    ((value - domainMin) / (domainMax - domainMin)) * (rangeMax - rangeMin)
  );
}

export function buildLinePath(
  values: ArrayLike<number>,
  xFor: (index: number) => number,
  yFor: (value: number) => number,
): string {
  let path = '';
  for (let index = 0; index < values.length; index += 1) {
    const command = index === 0 ? 'M' : 'L';
    path += `${command}${xFor(index).toFixed(2)},${yFor(values[index]).toFixed(2)} `;
  }
  return path.trim();
}

export function ticks(min: number, max: number, count = 5): number[] {
  if (count <= 1) return [min];
  return Array.from(
    { length: count },
    (_, index) => min + ((max - min) * index) / (count - 1),
  );
}

export const CHART_COLORS = {
  primary: 'var(--chart-primary)',
  blue: 'var(--chart-primary)',
  band: 'var(--chart-band)',
  red: 'var(--chart-theoretical)',
  gray: 'var(--chart-sample)',
  grid: 'var(--chart-grid)',
  text: 'var(--chart-axis)',
};

export const VARIANT_SERIES_COLORS = [
  'var(--chart-variant-1)',
  'var(--chart-variant-2)',
  'var(--chart-variant-3)',
  'var(--chart-variant-4)',
  'var(--chart-variant-5)',
] as const;

export function getVariantColor(index: number): string {
  return VARIANT_SERIES_COLORS[index % VARIANT_SERIES_COLORS.length];
}
