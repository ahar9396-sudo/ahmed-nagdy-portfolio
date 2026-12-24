'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const { t } = useLanguage();
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barsRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#080B12] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Experience Timeline */}
        <div className="lg:col-span-6">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.experienceSection.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              {t.experienceSection.heading}
            </h2>
            <p className="mt-3 text-sm text-ink-secondary">
              {t.experienceSection.subtitle}
            </p>
          </Reveal>

          <div className="relative mt-10 space-y-6 border-s border-white/12 ps-7">
            {t.experienceSection.items.map((item, idx) => (
              <Reveal key={item.organization} delay={idx * 0.08}>
                <div className="editorial-card relative rounded-sm p-6">
                  <span className="absolute -start-[34px] top-7 h-3 w-3 rounded-full border-2 border-accent-secondary bg-[#080B12]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-accent-secondary">
                      {item.period}
                    </span>
                    {item.current && (
                      <span className="rounded-sm border border-accent-secondary/30 bg-accent-primary/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.16em] text-accent-secondary uppercase">
                        {t.experienceSection.present}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-white">
                    {item.organization}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {item.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {item.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Creative Toolkit */}
        <div className="lg:col-span-6" ref={barsRef}>
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
              {t.toolkitSection.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-[clamp(2rem,4vw,3.3rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
              {t.toolkitSection.heading}
            </h2>
            <p className="mt-3 text-sm text-ink-secondary">
              {t.toolkitSection.subtitle}
            </p>
          </Reveal>

          <div className="mt-10 space-y-5">
            {t.toolkitSection.tools.map((tool) => (
              <div
                key={tool.code}
                className="editorial-card rounded-sm p-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-accent-secondary/30 bg-accent-primary/12 font-mono text-xs font-bold text-accent-secondary">
                      {tool.code}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {tool.name}
                      </h3>
                      <p className="text-xs text-ink-secondary">{tool.role}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.1em] text-accent-secondary">
                    {tool.level}
                  </span>
                </div>
                <div className="mt-4 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="skill-bar-fill h-full origin-left bg-gradient-to-r from-accent-primary to-accent-secondary rtl:origin-right"
                    style={{ width: `${tool.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
