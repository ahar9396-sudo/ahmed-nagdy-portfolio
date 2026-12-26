'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { MagneticButton } from '@/components/MagneticButton';
import { Reveal } from '@/components/Reveal';
import { WhatsAppIcon } from '@/components/SocialIcons';
import { getWhatsAppHref } from '@/lib/site';

export function ContactCtaSection() {
  const { t, locale, isArabic } = useLanguage();
  const whatsappHref = getWhatsAppHref(locale);

  return (
    <section
      id="contact-cta"
      className="relative scroll-mt-24 overflow-hidden border-t border-edge/10 bg-bg-secondary/45 py-28 transition-colors duration-300 sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        style={{ opacity: 'var(--ambient-glow-soft)' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[960px] px-5 text-center sm:px-8">
        <Reveal>
          <h2
            className={`font-display mx-auto max-w-4xl text-balance font-bold text-ink-primary ${
              isArabic
                ? 'text-[clamp(2.2rem,5.2vw,4.45rem)] leading-[1.28]'
                : 'text-[clamp(2.35rem,5.4vw,4.85rem)] leading-[1.06]'
            }`}
          >
            {t.contactSection.heading}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-secondary sm:text-lg">
            {t.contactSection.subtitle}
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
                <span>{t.contactSection.ctaPrimary}</span>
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
      </div>
    </section>
  );
}
