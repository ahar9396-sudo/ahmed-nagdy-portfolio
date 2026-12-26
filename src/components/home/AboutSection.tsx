'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { PortraitFrame } from '@/components/PortraitFrame';

export function AboutSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section id="about" className="relative scroll-mt-24 border-t border-edge/10 bg-bg-primary py-24 transition-colors duration-300 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Studio Portrait */}
        <Reveal className="lg:col-span-5">
          <PortraitFrame alt={t.brand.name} />
        </Reveal>

        {/* Copy */}
        <div className="lg:col-span-7">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold text-ink-primary">
              {t.aboutSection.heading}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {t.aboutSection.body}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 grid gap-5 border-y border-edge/10 py-7 sm:grid-cols-3">
              {t.aboutSection.focusLabels.map((item) => (
                <div key={item.k}>
                  <span dir="ltr" className="block font-mono text-[10px] tracking-[0.16em] text-ink-muted">
                    {item.k}
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-ink-primary">
                    {item.v}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2 border-b border-accent-primary pb-1.5 text-sm font-semibold text-ink-primary transition-colors hover:text-accent-secondary"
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
