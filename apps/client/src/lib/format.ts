import { LOCALE_TAGS, type SupportedLanguage } from '@/i18n';

export function formatNumber(
  value: number,
  language: SupportedLanguage = 'en',
  digits?: number,
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatCurrency(
  value: number,
  digits = 0,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatCompactCurrency(
  value: number,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Formats currency with an explicit plus sign for positive values. */
export function formatSignedCurrency(
  value: number,
  digits = 0,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    signDisplay: 'exceptZero',
  }).format(value);
}

export function formatCompactNumber(
  value: number,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

/** Formats a fraction as a percentage, e.g. 0.9954 -> 99.54%. */
export function formatFractionPercent(
  value: number,
  digits = 2,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** Formats a fraction as a signed percentage, e.g. -0.0046 -> -0.46%. */
export function formatSignedFractionPercent(
  value: number,
  digits = 2,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    signDisplay: 'exceptZero',
  }).format(value);
}

/** Formats an already-scaled percentage, e.g. 99.54 -> 99.54%. */
export function formatPercentValue(
  value: number,
  digits = 2,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language], {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value / 100);
}

export function formatCount(
  value: number,
  language: SupportedLanguage = 'en',
): string {
  return new Intl.NumberFormat(LOCALE_TAGS[language]).format(value);
}

export function formatDurationSeconds(
  milliseconds: number,
  language: SupportedLanguage = 'en',
): string {
  return `${formatNumber(milliseconds / 1000, language, 1)}s`;
}
