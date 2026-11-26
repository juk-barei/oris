export function formatCurrency(value: number, digits = 0): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatCompactCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Formats currency with an explicit plus sign for positive values. */
export function formatSignedCurrency(value: number, digits = 0): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${formatCurrency(value, digits)}`;
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Formats a fraction as a percentage, e.g. 0.9954 -> 99.54%. */
export function formatFractionPercent(value: number, digits = 2): string {
  return `${(value * 100).toFixed(digits)}%`;
}

/** Formats a fraction as a signed percentage, e.g. -0.0046 -> -0.46%. */
export function formatSignedFractionPercent(value: number, digits = 2): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${(value * 100).toFixed(digits)}%`;
}
