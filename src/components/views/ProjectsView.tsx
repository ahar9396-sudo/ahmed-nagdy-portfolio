'use client';

import { useMemo, useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS } from '@/lib/data/projects';
import type { ProjectCategory } from '@/lib/i18n/types';
import { ProjectCard } from '@/components/ProjectCard';
import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';
import { ContactCtaSection } from '@/components/home/ContactCtaSection';

export function ProjectsView() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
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

        {/* Filter Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-y border-white/[0.08] py-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const label = t.projectsSection.filters[cat];
              const count =
                cat === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'border-accent-primary bg-accent-primary text-white'
                      : 'border-white/10 bg-white/[0.02] text-ink-secondary hover:border-accent-secondary/40 hover:text-white'
                  }`}
                >
                  <span>{label}</span>
                  <span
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

          <p className="font-mono text-[11px] tracking-[0.14em] text-ink-secondary">
            {t.projectsPage.showing} {filtered.length} {t.projectsPage.of} {PROJECTS.length}{' '}
            {t.projectsPage.projectsWord}
          </p>
        </div>

        {/* Projects Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <Reveal key={project.slug} delay={Math.min(idx * 0.05, 0.25)}>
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
