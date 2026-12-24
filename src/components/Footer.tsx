'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { SITE_CONFIG, getVerifiedSocials } from '@/lib/site';

export function Footer() {
  const { t, isArabic } = useLanguage();
  const socials = getVerifiedSocials();
  const year = new Date().getFullYear();

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#080B12]">
      <div className="pointer-events-none absolute -top-24 start-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full bg-accent-primary/10 blur-[100px]" />

      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/[0.08] pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <img
                src="/brand/an-logo.png"
                alt="AN"
                width={40}
                height={48}
                className="h-12 w-auto"
              />
              <div>
                <p className="text-lg font-bold tracking-[0.14em] text-white">
                  {t.brand.name}
                </p>
                <p className="mt-0.5 text-xs text-accent-secondary">
                  {t.brand.role}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-secondary">
              {t.footer.statement}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-ink-secondary uppercase">
              {t.footer.navigation}
            </p>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-accent-secondary"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 opacity-0 transition-all group-hover:opacity-100 ${
                        isArabic ? '-scale-x-100' : ''
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="lg:col-span-3">
            <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-ink-secondary uppercase">
              {t.footer.connect}
            </p>
            <div className="space-y-3 text-sm">
              <div>
                <span className="block text-[11px] text-ink-muted">{t.footer.domainLabel}</span>
                <a
                  href={SITE_CONFIG.url}
                  dir="ltr"
                  className="inline-block font-mono text-xs text-white transition-colors hover:text-accent-secondary"
                >
                  {SITE_CONFIG.domain}
                </a>
              </div>
              {SITE_CONFIG.email && (
                <div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-xs text-white/85 transition-colors hover:text-accent-secondary"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              )}
              {socials.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {socials.map((s) => (
                    <a
                      key={s.key}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm border border-white/10 px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:border-accent-secondary/50 hover:text-white"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {year} {t.brand.name}. {t.footer.rights}</p>
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink-secondary">
            {t.footer.builtNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
