'use client';

import { Film, Sparkles, Megaphone, Smartphone, Cpu, Palette, AudioLines } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

const SERVICE_ICONS = [Film, Sparkles, Megaphone, Smartphone, Cpu, Palette, AudioLines];

export function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#080B12] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
            {t.servicesSection.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {t.servicesSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t.servicesSection.subtitle}
          </p>
        </Reveal>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {t.servicesSection.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            return (
              <Reveal key={service.num} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="group relative grid items-start gap-4 overflow-hidden py-7 transition-colors duration-300 hover:bg-white/[0.025] md:grid-cols-12 md:items-center md:px-4">
                  {/* Animated bottom accent underline sweep */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-gradient-to-r from-accent-primary via-accent-secondary to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l"
                  />

                  <div className="flex items-center gap-4 md:col-span-4">
                    <span className="font-mono text-xs text-ink-muted transition-colors duration-300 group-hover:text-accent-secondary">
                      {service.num}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-[#101827]/70 text-accent-secondary transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:rotate-3 group-hover:scale-105 group-hover:border-accent-secondary/60 group-hover:bg-accent-primary/20 group-hover:text-white">
                      <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-accent-secondary sm:text-xl">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-secondary transition-colors duration-300 group-hover:text-white/80 md:col-span-5">
                    {service.description}
                  </p>

                  <div className="md:col-span-3 md:text-end">
                    <span className="inline-block rounded-sm border border-white/10 bg-[#101827]/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-ink-secondary transition-all duration-300 group-hover:border-accent-secondary/45 group-hover:bg-accent-primary/10 group-hover:text-accent-secondary">
                      {service.tag}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
