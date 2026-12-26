'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  isDark: boolean;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'an_theme';

function applyTheme(next: Theme, disableTransitions = false) {
  const root = document.documentElement;
  if (disableTransitions) {
    root.classList.add('theme-switching');
  }
  root.setAttribute('data-theme', next);
  root.classList.remove('dark', 'light');
  root.classList.add(next);

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; SameSite=Lax`;

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', next === 'light' ? '#F5F7FB' : '#080B12');
  }

  if (disableTransitions) {
    // Force style recalc before removing the guard on the next frame
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        root.classList.remove('theme-switching');
      });
    });
  }
}

export function ThemeProvider({
  initialTheme = 'dark',
  children,
}: {
  initialTheme?: Theme;
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<Theme>(initialTheme);

  // Sync client state with the pre-hydration inline script / localStorage (zero flash)
  useEffect(() => {
    const domTheme = document.documentElement.getAttribute('data-theme');
    let resolved: Theme = initialTheme;

    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        resolved = stored;
      } else if (domTheme === 'light' || domTheme === 'dark') {
        resolved = domTheme;
      }
    } catch {
      if (domTheme === 'light' || domTheme === 'dark') {
        resolved = domTheme;
      }
    }

    if (resolved !== theme) {
      setThemeState(resolved);
    }
    applyTheme(resolved);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyTheme(next, true);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark: theme === 'dark',
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
