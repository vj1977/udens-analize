import { createContext, useContext, useState, useCallback } from 'react';
import translations from './translations';

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('lv');

  const t = useCallback(
    (key) => {
      const current = translations[lang];
      if (current && current[key] !== undefined) return current[key];
      // Fallback to Latvian
      const fallback = translations.lv;
      if (fallback && fallback[key] !== undefined) return fallback[key];
      return key;
    },
    [lang],
  );

  return (
    <LangContext.Provider value={{ t, lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useTranslation must be used inside <LangProvider>');
  return ctx;
}

export default LangContext;
