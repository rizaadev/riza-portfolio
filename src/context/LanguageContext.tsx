import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export type Locale = 'en' | 'id';

interface LanguageContextValue {
  lang: Locale;
  isId: boolean;
  setLang: (next: Locale) => void;
  toggleLang: () => void;
  pick: <T>(en: T, id: T) => T;
}

const STORAGE_KEY = 'rija-portfolio-lang';
const INDONESIA_TIMEZONES = new Set([
  'Asia/Jakarta',
  'Asia/Makassar',
  'Asia/Jayapura',
  'Asia/Pontianak',
]);

export function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang')?.toLowerCase();
    if (paramLang === 'id' || paramLang === 'en') {
      return paramLang;
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted modes
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && INDONESIA_TIMEZONES.has(tz)) {
      return 'id';
    }
  } catch {
    // Ignore Intl errors
  }

  try {
    const languages =
      navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    for (const entry of languages) {
      const lower = (entry || '').toLowerCase();
      if (lower === 'id' || lower.startsWith('id-') || lower.endsWith('-id')) {
        return 'id';
      }
    }
  } catch {
    // Ignore navigator errors
  }

  return 'en';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(detectInitialLocale);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Locale = prev === 'id' ? 'en' : 'id';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isId: lang === 'id',
      setLang,
      toggleLang,
      pick: <T,>(en: T, id: T) => (lang === 'id' ? id : en),
    }),
    [lang, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
