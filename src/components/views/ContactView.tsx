'use client';

import { ArrowUpRight, Phone } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { MagneticButton } from '@/components/MagneticButton';
import { Reveal } from '@/components/Reveal';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  VimeoIcon,
  WhatsAppIcon,
} from '@/components/SocialIcons';
import { SITE_CONFIG, WHATSAPP_NUMBER, getWhatsAppHref } from '@/lib/site';

const SECONDARY_SOCIALS = [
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

export function ContactView() {
  const { t, locale, isArabic } = useLanguage();
  const whatsappHref = getWhatsAppHref(locale);

  return (
    <div className="relative overflow-hidden bg-bg-primary pb-24 pt-32 transition-colors duration-300 sm:pt-36 lg:pb-32 lg:pt-44">
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        style={{ opacity: 'var(--ambient-glow-soft)' }}
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1000px] px-5 text-center sm:px-8">
        {/* Primary Direct WhatsApp CTA */}
        <Reveal>
          <h1
            className={`font-display mx-auto max-w-4xl text-balance font-bold text-ink-primary ${
              isArabic
                ? 'text-[clamp(2.35rem,5.4vw,4.7rem)] leading-[1.28]'
                : 'text-[clamp(2.55rem,5.8vw,5.15rem)] leading-[1.06]'
            }`}
          >
            {t.contactPage.title}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-secondary sm:text-lg">
            {t.contactPage.subtitle}
          </p>

          <div className="mt-10 flex items-center justify-center">
            <MagneticButton>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-primary btn-soft-lg group inline-flex items-center justify-center gap-3 px-8 py-[18px] text-sm font-semibold text-white hover:-translate-y-0.5 sm:px-10 sm:text-[15px]"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span>{t.contactPage.ctaPrimary}</span>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                    isArabic
                      ? '-scale-x-100 group-hover:-translate-x-0.5'
                      : 'group-hover:translate-x-0.5'
                  }`}
                />
              </a>
            </MagneticButton>
          </div>
        </Reveal>

        {/* Quiet Secondary Details (Phone, Availability, Socials) */}
        <Reveal delay={0.12} className="mt-20 border-t border-edge/10 pt-12">
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink-muted uppercase">
            {t.contactPage.infoTitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5 text-sm">
            <div>
              <span className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                {t.footer.phoneLabel}
              </span>
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                dir="ltr"
                className="mt-1.5 inline-flex items-center gap-2 font-mono text-sm font-medium text-ink-primary/90 transition-colors hover:text-accent-secondary"
              >
                <Phone className="h-3.5 w-3.5 text-accent-secondary" />
                <span>+20 103 252 1980</span>
              </a>
            </div>

            {t.contactPage.infoItems.map((item) => (
              <div key={item.label}>
                <span className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                  {item.label}
                </span>
                <span
                  dir={item.value.includes('.') && !item.value.includes(' ') ? 'ltr' : undefined}
                  className="mt-1.5 inline-block text-sm font-medium text-ink-primary/85"
                >
                  {item.value}
                </span>
              </div>
            ))}

            {SITE_CONFIG.email && (
              <div>
                <span className="block font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                  Email
                </span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  dir="ltr"
                  className="mt-1.5 inline-block text-sm font-medium text-ink-primary/90 transition-colors hover:text-accent-secondary"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            )}
          </div>

          <ul className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {SECONDARY_SOCIALS.map(({ key, url, Icon }) => {
              const label = t.footer.socialLabels[key];
              return (
                <li key={key}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="liquid-glass-pill group flex h-11 w-11 items-center justify-center rounded-full text-ink-primary/85 hover:-translate-y-0.5 hover:text-accent-secondary"
                  >
                    <Icon className="h-[17px] w-[17px] transition-transform duration-300 group-hover:scale-110" />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
