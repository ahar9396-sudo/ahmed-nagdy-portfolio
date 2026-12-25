'use client';

import Link from 'next/link';
import { Film, Mic, Clapperboard, Sparkles, Palette, Check, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { getPosterSrc } from '@/lib/site';

const SERVICE_ICONS = [Film, Mic, Clapperboard, Sparkles, Palette];

// Authentic real media previews mapped to each service pillar (no fake mockups)
const SERVICE_PREVIEWS = [
  { poster: 'mashhour-new-001', href: '/projects/mashhour-eye-center' },
  { poster: 'drmiad-01', href: '/projects/dr-miad-al-anazi' },
  { poster: 'event-opening', href: '/projects/events-and-corporate-promos' },
  { poster: 'other-company-setup', href: '/projects/motion-and-campaigns' },
  { poster: 'grading-01', href: '/projects/color-grading-showcase' },
];

export function ServicesSection() {
  const { t, isArabic } = useLanguage();
  const topThree = t.servicesSection.items.slice(0, 3);
  const bottomTwo = t.servicesSection.items.slice(3);

  const renderCard = (
    service: (typeof t.servicesSection.items)[number],
    idx: number
  ) => {
    const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
    const preview = SERVICE_PREVIEWS[idx % SERVICE_PREVIEWS.length];
    return (
      <Reveal key={service.num} delay={idx * 0.05} className="h-full">
        <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-white/[0.09] bg-[#101827]/50 p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent-secondary/45 hover:bg-[#101827]/85 hover:shadow-[0_22px_55px_-28px_rgba(37,99,235,0.42)] sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent-primary via-accent-secondary to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 rtl:origin-right rtl:bg-gradient-to-l"
          />

          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/12 bg-[#080B12]/80 text-accent-secondary transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:rotate-3 group-hover:scale-105 group-hover:border-accent-secondary/60 group-hover:bg-accent-primary/20 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-xs tracking-[0.2em] text-ink-muted transition-colors duration-300 group-hover:text-accent-secondary"
                >
                  {service.num}
                </span>
              </div>

              <span
                dir="ltr"
                className="rounded-sm border border-white/10 bg-[#080B12]/70 px-2 py-1 font-mono text-[9px] tracking-[0.12em] text-ink-secondary transition-colors duration-300 group-hover:border-accent-secondary/40 group-hover:text-accent-secondary"
              >
                {service.tag}
              </span>
            </div>

            <h3 className="mt-6 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-accent-secondary">
              {service.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary transition-colors duration-300 group-hover:text-white/80">
              {service.description}
            </p>
          </div>

          <div className="mt-6 space-y-5 border-t border-white/[0.08] pt-5">
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-ink-muted">
                {t.servicesSection.deliverablesLabel}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-snug text-white/85 transition-colors duration-300 group-hover:text-white sm:text-[13px]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-accent-secondary/35 bg-accent-primary/10 text-accent-secondary">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle real-work thumbnail link */}
            <Link
              href={preview.href}
              className="group/prev flex items-center justify-between gap-3 rounded-sm border border-white/[0.08] bg-[#080B12]/60 p-2 transition-colors duration-300 hover:border-accent-secondary/45"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-16 shrink-0 overflow-hidden rounded-sm bg-[#080B12]">
                  <img
                    src={getPosterSrc(preview.poster)}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top opacity-80 transition-all duration-500 group-hover/prev:scale-105 group-hover/prev:opacity-100"
                  />
                </div>
                <span className="truncate font-mono text-[10px] tracking-[0.12em] text-ink-secondary transition-colors group-hover/prev:text-white">
                  {t.projectsSection.viewCaseStudy}
                </span>
              </div>
              <ArrowUpRight
                className={`h-3.5 w-3.5 shrink-0 text-accent-secondary transition-transform duration-300 group-hover/prev:-translate-y-0.5 ${
                  isArabic ? '-scale-x-100 group-hover/prev:-translate-x-0.5' : 'group-hover/prev:translate-x-0.5'
                }`}
              />
            </Link>
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <section
      id="services"
      className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#080B12] py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 end-[-8%] h-[360px] w-[420px] rounded-full bg-accent-primary/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
            {t.servicesSection.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
            {t.servicesSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t.servicesSection.subtitle}
          </p>
        </Reveal>

        {/* Balanced 3 + 2 editorial grid for 5 full-range services */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {topThree.map((service, idx) => renderCard(service, idx))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {bottomTwo.map((service, idx) => renderCard(service, idx + 3))}
        </div>
      </div>
    </section>
  );
}
