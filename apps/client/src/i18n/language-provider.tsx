import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LOCALE_TAGS,
  getTranslation,
  isSupportedLanguage,
  type SupportedLanguage,
  type TranslationSchema,
} from './config';

export interface LanguageContextValue {
  language: SupportedLanguage;
  locale: string;
  dict: TranslationSchema;
  setLanguage: (language: SupportedLanguage) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  locale: LOCALE_TAGS[DEFAULT_LANGUAGE],
  dict: getTranslation(DEFAULT_LANGUAGE),
  setLanguage: () => undefined,
});

export interface LanguageProviderProps {
  children: ReactNode;
  initialLanguage?: SupportedLanguage;
}

function readStoredLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isSupportedLanguage(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function LanguageProvider({
  children,
  initialLanguage,
}: LanguageProviderProps) {
  const [language, setLanguageState] = useState<SupportedLanguage>(
    () => initialLanguage ?? readStoredLanguage(),
  );

  const setLanguage = useCallback((next: SupportedLanguage) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private or restricted contexts.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      locale: LOCALE_TAGS[language],
      dict: getTranslation(language),
      setLanguage,
    }),
    [language, setLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
