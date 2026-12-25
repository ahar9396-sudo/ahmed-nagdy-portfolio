'use client';

import { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS, projectMatchesCategory } from '@/lib/data/projects';
import type { ProjectCategory } from '@/lib/i18n/types';
import { ProjectCard } from '@/components/ProjectCard';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';

export function ProjectsView() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => projectMatchesCategory(p, activeCategory));
  }, [activeCategory]);

  return (
    <div className="bg-[#080B12] pt-28 lg:pt-36">
      <section className="mx-auto max-w-[1400px] px-5 pb-20 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary">
            {t.projectsPage.eyebrow}
          </p>
          <h1 className="font-display mt-4 text-[clamp(2.3rem,5.2vw,4.7rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
            {t.projectsPage.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
            {t.projectsPage.subtitle}
          </p>
        </Reveal>

        {/* Multi-category ARIA Filter Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-y border-white/[0.08] py-5 lg:flex-row lg:items-center">
          <div
            className="flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
            role="tablist"
            aria-label="Project categories"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const label = t.projectsSection.filters[cat];
              const count = PROJECTS.filter((p) => projectMatchesCategory(p, cat)).length;
              if (count === 0) return null;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 ${
                    active
                      ? 'border-accent-primary bg-accent-primary text-white shadow-[0_8px_22px_-10px_rgba(37,99,235,0.8)]'
                      : 'border-white/10 bg-white/[0.02] text-ink-secondary hover:border-accent-secondary/45 hover:text-white'
                  }`}
                >
                  <span>{label}</span>
                  <span
                    dir="ltr"
                    className={`font-mono text-[10px] ${
                      active ? 'text-white/80' : 'text-ink-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            {t.projectsPage.showing} {filtered.length} {t.projectsPage.of} {PROJECTS.length}{' '}
            {t.projectsPage.projectsWord}
          </p>
        </div>

        {/* Projects Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={`${activeCategory}-${project.slug}`} delay={Math.min(idx * 0.04, 0.22)}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-16 rounded-sm border border-white/10 bg-[#101827]/40 p-12 text-center text-sm text-ink-secondary">
            {t.projectsPage.empty}
          </div>
        )}
      </section>

      <ContactCtaSection />
    </div>
  );
}
