import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { amTranslations } from './am';
import { enTranslations } from './en';
import { omTranslations } from './om';
import type { SupportedLanguage, TranslationDictionary } from './types';

const DICTIONARIES: Record<SupportedLanguage, TranslationDictionary> = {
  en: enTranslations,
  am: amTranslations,
  om: omTranslations,
};

interface I18nContextValue {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
}

const I18nContext = createContext<I18nContextValue>({
  language: 'en',
  setLanguage: () => {},
  t: enTranslations,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<SupportedLanguage>('en');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, setLanguage, t: DICTIONARIES[language] }}>
      {children}
    </I18nContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}
