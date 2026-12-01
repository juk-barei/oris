import { en, type TranslationSchema } from './locales/en';
import { km } from './locales/km';

export type SupportedLanguage = 'en' | 'km';

export const DEFAULT_LANGUAGE: SupportedLanguage = 'en';
export const LANGUAGE_STORAGE_KEY = 'oris.language';

export const LOCALE_TAGS: Record<SupportedLanguage, string> = {
  en: 'en-US',
  km: 'km-KH',
};

export const translations: Record<SupportedLanguage, TranslationSchema> = {
  en,
  km,
};

export function isSupportedLanguage(
  value: string | null | undefined,
): value is SupportedLanguage {
  return value === 'en' || value === 'km';
}

/**
 * Returns the dictionary for the specified language.
 */
export function getTranslation(
  lang: SupportedLanguage = DEFAULT_LANGUAGE,
): TranslationSchema {
  return translations[lang];
}

/**
 * Replaces named placeholders such as `{count}` with preformatted values.
 * Values are formatted before interpolation so locale rules stay in the
 * formatter layer.
 */
export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export function plural(
  count: number,
  forms: { one: string; other: string },
): string {
  return count === 1 ? forms.one : forms.other;
}

export { en, km, type TranslationSchema };
