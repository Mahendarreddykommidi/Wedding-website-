import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import enDict from '../locales/en.json';
import teDict from '../locales/te.json';
import type { Language } from '../utils/weddingLogic';

type TranslationDict = Record<string, unknown>;

const DICTIONARIES: Record<Language, TranslationDict> = {
  te: teDict as TranslationDict,
  en: enDict as TranslationDict,
};

const STORAGE_KEY = 'forever_together_lang';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolvePath(obj: TranslationDict, path: string): string | undefined {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'te') {
        return saved;
      }
    }
    return 'te'; // Default language: Telugu
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'te' ? 'en' : 'te');
  }, [language, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === 'te'
        ? 'మన పెళ్లి వేడుక – అనన్య & అర్జున్ | Forever Together'
        : 'Forever Together – Ananya & Arjun | మన పెళ్లి వేడుక';
  }, [language]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const activeDict = DICTIONARIES[language];
      let text = resolvePath(activeDict, key) ?? resolvePath(DICTIONARIES.en, key) ?? key;
      if (vars) {
        for (const [varKey, varVal] of Object.entries(vars)) {
          text = text.replace(new RegExp(`\\{${varKey}\\}`, 'g'), String(varVal));
        }
      }
      return text;
    },
    [language]
  );

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t }),
    [language, setLanguage, toggleLanguage, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
