'use client';

import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { useLanguage } from './LanguageProvider';
import { SITE_CONFIG } from '@/lib/site';
import {
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  FacebookIcon,
  VimeoIcon,
} from './SocialIcons';

const SOCIAL_LINKS = [
  {
    key: 'instagram' as const,
    url: 'https://www.instagram.com/ahmednagdyofficial/?hl=ar',
    Icon: InstagramIcon,
  },
  {
    key: 'linkedin' as const,
    url: 'https://www.linkedin.com/in/ahmed-nagdy3/',
    Icon: LinkedInIcon,
  },
  {
    key: 'tiktok' as const,
    url: 'https://www.tiktok.com/@ahmednagdyofficial',
    Icon: TikTokIcon,
  },
  {
    key: 'facebook' as const,
    url: 'https://www.facebook.com/AhmedNagdy32?locale=ar_AR',
    Icon: FacebookIcon,
  },
  {
    key: 'vimeo' as const,
    url: 'https://vimeo.com/user218149201',
    Icon: VimeoIcon,
  },
];

export function Footer() {
  const { t, isArabic } = useLanguage();

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/projects', label: t.nav.projects },
    { href: '/#services', label: t.nav.services },
    { href: '/#color-grading', label: t.nav.colorGrading },
    { href: '/#how-i-work', label: t.nav.howIWork },
    { href: '/#faq', label: t.nav.faq },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-edge/10 bg-bg-primary transition-colors duration-300">
      <div
        aria-hidden="true"
        style={{ opacity: 'var(--ambient-glow-soft)' }}
        className="pointer-events-none absolute -top-24 start-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full bg-accent-primary blur-[100px]"
      />

      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-edge/10 pb-14 lg:grid-cols-12">
          {/* Personal Identity, Title & Services Summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/brand/an-logo.png"
                alt="AN"
                width={40}
                height={48}
                className="an-logo-mark h-12 w-auto"
              />
              <div>
                <p className="text-lg font-bold tracking-[0.12em] text-ink-primary">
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

          {/* Website Navigation */}
          <div className="lg:col-span-3">
            <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-ink-secondary uppercase">
              {t.footer.navigation}
            </p>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-ink-primary/80 transition-colors hover:text-accent-secondary"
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

          {/* Direct Contact (Phone & Domain — no duplicate WhatsApp in footer) */}
          <div className="lg:col-span-4">
            <p className="mb-4 font-mono text-[10px] tracking-[0.16em] text-ink-secondary uppercase">
              {t.footer.connect}
            </p>
            <div className="space-y-4 text-sm">
              <div>
                <span className="block text-[11px] text-ink-muted">{t.footer.phoneLabel}</span>
                <a
                  href="tel:+201032521980"
                  dir="ltr"
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-medium text-ink-primary transition-colors hover:text-accent-secondary"
                >
                  <Phone className="h-3.5 w-3.5 text-accent-secondary" />
                  <span>+20 103 252 1980</span>
                </a>
              </div>

              <div>
                <span className="block text-[11px] text-ink-muted">{t.footer.domainLabel}</span>
                <a
                  href={SITE_CONFIG.url}
                  dir="ltr"
                  className="mt-0.5 inline-block font-mono text-xs text-ink-primary/85 transition-colors hover:text-accent-secondary"
                >
                  {SITE_CONFIG.domain}
                </a>
              </div>

              {SITE_CONFIG.email && (
                <div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    dir="ltr"
                    className="inline-block text-xs text-ink-primary/85 transition-colors hover:text-accent-secondary"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean Social Media Icon Row (Instagram, LinkedIn, TikTok, Facebook, Vimeo) */}
        <div className="flex flex-col items-center justify-center gap-4 border-b border-edge/10 py-8">
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink-secondary uppercase">
            {t.footer.followMe}
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            {SOCIAL_LINKS.map(({ key, url, Icon }) => {
              const label = t.footer.socialLabels[key];
              return (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="liquid-glass-pill group flex h-11 w-11 items-center justify-center rounded-full text-ink-primary/85 hover:-translate-y-0.5 hover:text-accent-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-secondary"
                  >
                    <Icon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Centered Copyright (sole final element) */}
        <div className="mt-8 flex items-center justify-center text-center">
          <p dir="ltr" className="text-xs tracking-[0.04em] text-ink-muted">
            © 2026 AHMED NAGDY. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
