'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

gsap.registerPlugin(ScrollTrigger);

export function WorkflowSection() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.workflow-line-fill',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-i-work"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.07] bg-[#101827]/35 py-24 lg:py-32"
    >
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-16 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
            {t.workflowSection.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white">
            {t.workflowSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t.workflowSection.subtitle}
          </p>
        </Reveal>

        {/* Sequential 4-Step Timeline */}
        <div ref={trackRef} className="relative">
          {/* Desktop connecting progress track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-[22px] hidden h-px bg-white/10 lg:block"
          >
            <div className="workflow-line-fill h-full w-full origin-left bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-primary/40 rtl:origin-right rtl:bg-gradient-to-l" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.workflowSection.steps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.08} className="h-full">
                <div className="group relative flex h-full flex-col justify-between pt-2">
                  <div>
                    {/* Step node */}
                    <div className="relative z-10 mb-7 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-accent-secondary/45 bg-[#080B12] font-mono text-xs font-bold text-accent-secondary transition-all duration-300 group-hover:border-accent-secondary group-hover:bg-accent-primary group-hover:text-white">
                        {step.num}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-ink-muted">
                        {t.workflowSection.stepLabel} {step.num}
                      </span>
                    </div>

                    {/* Step Card */}
                    <div className="editorial-card relative h-[calc(100%-4.25rem)] overflow-hidden rounded-sm p-6 transition-all duration-500 hover:-translate-y-1">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent-primary to-accent-secondary transition-transform duration-500 group-hover:scale-x-100 rtl:origin-right"
                      />
                      <h3 className="text-lg font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-accent-secondary sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
