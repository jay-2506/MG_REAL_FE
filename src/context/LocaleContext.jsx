import { createContext, useContext, useState, useCallback } from 'react';
import { LOCALES, getNestedTranslation } from '@/locales';

const LocaleContext = createContext(null);

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState('en');

  const t = useCallback(
    (keyPath, fallback) => {
      const dictionary = LOCALES[locale] || LOCALES.en;
      return getNestedTranslation(dictionary, keyPath, fallback);
    },
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
