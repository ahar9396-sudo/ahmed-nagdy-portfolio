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
  WhatsAppIcon,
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
    key: 'whatsapp' as const,
    url: 'https://wa.me/201032521980',
    Icon: WhatsAppIcon,
  },
];

export function Footer() {
  const { t, isArabic } = useLanguage();
  const year = new Date().getFullYear();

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
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#080B12]">
      <div className="pointer-events-none absolute -top-24 start-1/2 h-48 w-[640px] -translate-x-1/2 rounded-full bg-accent-primary/10 blur-[100px]" />

      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/[0.08] pb-14 lg:grid-cols-12">
          {/* 1–3. Personal Identity, Title & Services Summary */}
          <div className="lg:col-span-5">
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

          {/* 4. Website Navigation */}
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

          {/* 5. Direct Contact (Phone, WhatsApp, Domain) */}
          <div className="lg:col-span-4">
            <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-ink-secondary uppercase">
              {t.footer.connect}
            </p>
            <div className="space-y-4 text-sm">
              <div>
                <span className="block text-[11px] text-ink-muted">{t.footer.phoneLabel}</span>
                <a
                  href="tel:+201032521980"
                  dir="ltr"
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm font-medium text-white transition-colors hover:text-accent-secondary"
                >
                  <Phone className="h-3.5 w-3.5 text-accent-secondary" />
                  <span>+20 103 252 1980</span>
                </a>
              </div>

              <div>
                <a
                  href="https://wa.me/201032521980"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/90 transition-all duration-300 hover:border-accent-secondary/60 hover:bg-accent-primary/15 hover:text-white"
                >
                  <WhatsAppIcon className="h-4 w-4 text-accent-secondary transition-transform duration-300 group-hover:scale-110" />
                  <span>{t.footer.whatsappCta}</span>
                </a>
              </div>

              <div>
                <span className="block text-[11px] text-ink-muted">{t.footer.domainLabel}</span>
                <a
                  href={SITE_CONFIG.url}
                  dir="ltr"
                  className="mt-0.5 inline-block font-mono text-xs text-white/85 transition-colors hover:text-accent-secondary"
                >
                  {SITE_CONFIG.domain}
                </a>
              </div>

              {SITE_CONFIG.email && (
                <div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    dir="ltr"
                    className="inline-block text-xs text-white/85 transition-colors hover:text-accent-secondary"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 6. Balanced Circular Social Media Icon Row (Ezzeldin Hassan reference-inspired) */}
        <div className="flex flex-col items-center justify-center gap-4 border-b border-white/[0.08] py-8">
          <p className="font-mono text-[10px] tracking-[0.22em] text-ink-secondary uppercase">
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
                    className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.02] text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-secondary hover:bg-accent-primary/20 hover:text-white hover:shadow-[0_0_24px_-6px_rgba(96,165,250,0.55)]"
                  >
                    <Icon className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 7. Copyright */}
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
