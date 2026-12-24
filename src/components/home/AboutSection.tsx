'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

export function AboutSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="about" className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#080B12] py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Studio Portrait */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-[430px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 -z-10 rounded-sm border border-accent-primary/25 bg-accent-primary/[0.04]"
            />
            <div className="hud-corners overflow-hidden rounded-sm border border-white/12 bg-[#101827]">
              <img
                src="/brand/ahmed-portrait.webp"
                alt={t.brand.name}
                width={768}
                height={1239}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-secondary">
              <span>{t.brand.name}</span>
              <span className="text-accent-secondary">AN // 2026</span>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.aboutSection.eyebrow}
            </p>
            <h2 className="font-display mt-4 text-[clamp(2rem,4.4vw,3.75rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
              {t.aboutSection.heading}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {t.aboutSection.body}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 grid gap-5 border-y border-white/[0.08] py-7 sm:grid-cols-3">
              {t.aboutSection.focusLabels.map((item) => (
                <div key={item.k}>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-muted">
                    {item.k}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-white">
                    {item.v}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2 border-b border-accent-primary pb-1.5 text-sm font-semibold text-white transition-colors hover:text-accent-secondary"
            >
              <span>{t.aboutSection.cta}</span>
              <ArrowUpRight
                className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  isArabic ? '-scale-x-100 group-hover:-translate-x-0.5' : ''
                }`}
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
