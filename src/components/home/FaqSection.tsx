'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 border-t border-edge/10 bg-bg-primary py-24 transition-colors duration-300 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Heading Column */}
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold text-ink-primary">
              {t.faqSection.heading}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t.faqSection.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Accordion Column */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-edge/10 border-y border-edge/10">
            {t.faqSection.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-trigger-${idx}`;

              return (
                <Reveal key={idx} delay={Math.min(idx * 0.04, 0.2)}>
                  <div className="group">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggle(idx)}
                        className="flex w-full items-center justify-between gap-4 py-6 text-start transition-colors hover:text-accent-secondary"
                      >
                        <span
                          className={`text-base font-semibold transition-colors duration-300 sm:text-lg ${
                            isOpen ? 'text-accent-secondary' : 'text-ink-primary'
                          }`}
                        >
                          {item.q}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 border border-accent-secondary bg-accent-primary/15 text-accent-secondary'
                              : 'liquid-glass-pill text-ink-primary/80 group-hover:text-accent-secondary'
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
