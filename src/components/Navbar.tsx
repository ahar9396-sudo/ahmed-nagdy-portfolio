'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { useTheme } from './ThemeProvider';

export function Navbar() {
  const { t, toggleLocale, isArabic } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    const timer = window.setTimeout(onScroll, 180);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = useMemo(
    () => [
      { href: '/', label: t.nav.home },
      { href: '/about', label: t.nav.about },
      { href: '/projects', label: t.nav.projects },
      { href: '/#services', label: t.nav.services },
      { href: '/#how-i-work', label: t.nav.howIWork },
      { href: '/#faq', label: t.nav.faq },
      { href: '/contact', label: t.nav.contact },
    ],
    [t.nav]
  );

  const isActive = useCallback(
    (href: string) => {
      if (href === '/') return pathname === '/';
      if (href.startsWith('/#')) return false;
      return pathname.startsWith(href);
    },
    [pathname]
  );

  const themeLabel = isDark ? t.nav.themeToLight : t.nav.themeToDark;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'px-3 pt-3 sm:px-6 sm:pt-4' : 'px-0 pt-0'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-2 transition-all duration-500 ${
            scrolled
              ? 'liquid-glass-nav max-w-[1320px] rounded-2xl px-4 py-2.5 sm:px-6'
              : 'max-w-[1400px] border-b border-transparent bg-transparent px-4 py-5 sm:px-8 lg:px-12'
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-accent-secondary"
            aria-label={t.brand.name}
          >
            <span className="liquid-glass-pill relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg p-1.5">
              <img
                src="/brand/an-logo.png"
                alt="AN"
                width={28}
                height={33}
                className="an-logo-mark h-full w-auto transition-transform duration-300 group-hover:scale-110"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-[11px] font-bold tracking-[0.12em] text-ink-primary sm:text-sm sm:tracking-[0.14em]">
                {t.brand.name}
              </span>
              <span dir="ltr" className="mt-1 hidden font-mono text-[9px] tracking-[0.16em] text-ink-secondary sm:block">
                {t.brand.domain.toUpperCase()}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation — Clean text-only scale & brand-blue hover/active */}
          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-block origin-center whitespace-nowrap px-3 py-2 text-xs transition-[transform,color] duration-200 ease-out hover:scale-[1.08] hover:text-accent-secondary focus-visible:text-accent-secondary motion-reduce:transform-none motion-reduce:transition-none xl:px-3.5 ${
                    isArabic ? 'tracking-normal' : 'tracking-[0.02em]'
                  } ${
                    active
                      ? 'font-semibold text-accent-secondary'
                      : 'font-medium text-ink-secondary'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Controls: Theme Toggle (circle), Language Switch (soft rect), Start a Project (soft rect), Mobile Menu (circle) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="liquid-glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-primary hover:text-accent-secondary"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={toggleLocale}
              className="liquid-glass-pill btn-soft inline-flex h-9 items-center gap-1.5 px-3 text-[11px] font-medium text-ink-primary sm:px-3.5"
              aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="h-3.5 w-3.5 text-accent-secondary" />
              <span>{t.nav.switchLang}</span>
            </button>

            <Link
              href="/contact"
              className="liquid-glass-primary btn-soft group hidden h-9 items-center gap-1.5 px-4 text-xs font-semibold text-white hover:-translate-y-0.5 sm:inline-flex"
            >
              <span>{t.nav.startProject}</span>
              <ArrowUpRight
                className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                  isArabic
                    ? '-scale-x-100 group-hover:-translate-x-0.5'
                    : 'group-hover:translate-x-0.5'
                }`}
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="liquid-glass-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-primary lg:hidden"
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-bg-primary px-6 pb-10 pt-28 transition-all duration-500 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-edge/10 py-3.5 text-xl transition-colors duration-200 active:text-accent-secondary sm:text-2xl ${
                  active
                    ? 'font-bold text-accent-secondary'
                    : 'font-semibold text-ink-primary hover:text-accent-secondary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-4 border-t border-edge/10 pt-6">
          <p dir="ltr" className="font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            {t.brand.shortRole.toUpperCase()}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-ink-secondary">{t.brand.domain}</span>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="liquid-glass-primary btn-soft inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-white"
            >
              <span>{t.nav.startProject}</span>
              <ArrowUpRight className={`h-3.5 w-3.5 ${isArabic ? '-scale-x-100' : ''}`} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
