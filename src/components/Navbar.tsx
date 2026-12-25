'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

export function Navbar() {
  const { t, toggleLocale, isArabic } = useLanguage();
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

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
    { href: '/#services', label: t.nav.services },
    { href: '/#how-i-work', label: t.nav.howIWork },
    { href: '/#faq', label: t.nav.faq },
    { href: '/contact', label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#080B12]/85 py-3 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-accent-secondary"
            aria-label={t.brand.name}
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#101827]/70 p-1.5 transition-all duration-300 group-hover:border-accent-secondary/50 group-hover:bg-accent-primary/15">
              <img
                src="/brand/an-logo.png"
                alt="AN"
                width={28}
                height={33}
                className="h-full w-auto transition-transform duration-300 group-hover:scale-110"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-[11px] font-bold tracking-[0.14em] text-white sm:text-sm sm:tracking-[0.16em]">
                {t.brand.name}
              </span>
              <span dir="ltr" className="mt-1 hidden font-mono text-[9px] tracking-[0.18em] text-ink-secondary sm:block">
                {t.brand.domain.toUpperCase()}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap px-2.5 py-2 text-xs font-medium transition-colors xl:px-3.5 ${
                  isArabic ? 'tracking-normal' : 'tracking-[0.04em]'
                } ${
                  isActive(item.href)
                    ? 'text-white'
                    : 'text-ink-secondary hover:text-white'
                }`}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute inset-x-3 bottom-0.5 h-[1.5px] bg-accent-primary" />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-white transition-colors hover:border-accent-secondary/50 hover:bg-accent-primary/10"
              aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              <Globe className="h-3.5 w-3.5 text-accent-secondary" />
              <span>{t.nav.switchLang}</span>
            </button>

            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-sm bg-accent-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500 sm:inline-flex"
            >
              <span>{t.nav.startProject}</span>
              <ArrowUpRight className={`h-3.5 w-3.5 ${isArabic ? '-scale-x-100' : ''}`} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 bg-white/[0.03] text-white transition-colors hover:border-accent-secondary/50 lg:hidden"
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
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#080B12] px-6 pb-10 pt-28 transition-all duration-500 lg:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
          {navItems.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`group flex items-baseline justify-between border-b border-white/[0.07] py-3.5 text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                isActive(item.href) ? 'text-accent-secondary' : 'text-white hover:text-accent-secondary'
              }`}
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-ink-secondary">0{idx + 1}</span>
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6">
          <p className="font-mono text-[11px] tracking-[0.16em] text-ink-secondary">
            {t.brand.shortRole.toUpperCase()}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-ink-secondary">{t.brand.domain}</span>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-sm bg-accent-primary px-4 py-2 text-xs font-semibold text-white"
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
