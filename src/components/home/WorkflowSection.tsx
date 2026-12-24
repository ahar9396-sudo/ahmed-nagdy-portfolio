'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

export function WorkflowSection() {
  const { t } = useLanguage();

  return (
    <section
      id="workflow"
      className="relative scroll-mt-24 border-t border-white/[0.07] bg-[#101827]/35 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-14 max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
            {t.workflowSection.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            {t.workflowSection.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t.workflowSection.subtitle}
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {t.workflowSection.steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 0.06}>
              <div className="editorial-card flex h-full flex-col justify-between rounded-sm p-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-accent-secondary">
                      {step.num}
                    </span>
                    <span className="h-px w-8 bg-white/15" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 h-[2px] w-full bg-white/[0.06]">
                  <div
                    className="h-full bg-accent-primary"
                    style={{ width: `${(idx + 1) * 20}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
