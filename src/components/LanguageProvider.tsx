'use client';

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import type { Locale } from '@/lib/i18n/types';
import { getDictionary } from '@/lib/i18n/translations';

interface LanguageContextValue {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  isArabic: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: ReturnType<typeof getDictionary>;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const COOKIE_KEY = 'an_lang';

function persistLocale(next: Locale) {
  try {
    window.localStorage.setItem(COOKIE_KEY, next);
  } catch {
    // ignore storage quota errors
  }
  document.cookie = `${COOKIE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  document.title =
    next === 'ar'
      ? 'أحمد نجدي — مونتير ومصمم موشن جرافيك'
      : 'Ahmed Nagdy — Video Editor & Motion Graphics Designer';
}

export function LanguageProvider({
  initialLocale = 'en',
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    // Hydrate from localStorage if user explicitly switched previously
    try {
      const stored = window.localStorage.getItem(COOKIE_KEY);
      if ((stored === 'ar' || stored === 'en') && stored !== locale) {
        setLocaleState(stored);
        document.documentElement.lang = stored;
        document.documentElement.dir = stored === 'ar' ? 'rtl' : 'ltr';
      } else {
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
      }
    } catch {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === 'en' ? 'ar' : 'en';
      persistLocale(next);
      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: locale === 'ar' ? 'rtl' : 'ltr',
      isArabic: locale === 'ar',
      setLocale,
      toggleLocale,
      t: getDictionary(locale),
    }),
    [locale, setLocale, toggleLocale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
