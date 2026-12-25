'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { MagneticButton } from '@/components/MagneticButton';
import { Reveal } from '@/components/Reveal';

export function ContactCtaSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section
      id="contact-cta"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.07] bg-[#101827]/50 py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-grid opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-primary/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 text-center sm:px-8">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.24em] text-accent-secondary">
            {t.contactSection.eyebrow}
          </p>
          <h2
            className={`font-display mx-auto mt-5 max-w-4xl font-bold text-white ${
              isArabic
                ? 'text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.2] tracking-normal'
                : 'text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[1.0] tracking-[-0.04em]'
            }`}
          >
            {t.contactSection.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {t.contactSection.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-sm bg-accent-primary px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_12px_30px_-10px_rgba(37,99,235,0.75)]"
              >
                <span>{t.contactSection.ctaPrimary}</span>
                <ArrowUpRight
                  className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                    isArabic
                      ? '-scale-x-100 group-hover:-translate-x-0.5'
                      : 'group-hover:translate-x-0.5'
                  }`}
                />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:border-accent-secondary/60 hover:bg-accent-primary/10"
              >
                <span>{t.contactSection.ctaSecondary}</span>
              </Link>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
