'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Play, Clock } from 'lucide-react';
import type { Project } from '@/lib/i18n/types';
import { getPosterSrc } from '@/lib/site';
import { useLanguage } from '@/components/LanguageProvider';
import { VideoPlayer } from '@/components/VideoPlayer';
import { ProjectCard } from '@/components/ProjectCard';
import { Reveal } from '@/components/Reveal';

export function CaseStudyView({
  project,
  related,
}: {
  project: Project;
  related: Project[];
}) {
  const { locale, t, isArabic } = useLanguage();
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const activeVideo = project.videos[activeVideoIndex] || project.videos[0];

  return (
    <div className="bg-[#080B12] pt-28 lg:pt-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-ink-secondary transition-colors hover:text-accent-secondary"
        >
          <ArrowLeft className={`h-3.5 w-3.5 ${isArabic ? 'rotate-180' : ''}`} />
          <span>{t.caseStudy.backToProjects}</span>
        </Link>

        {/* Project Hero */}
        <div className="mt-8 grid gap-10 border-b border-white/[0.08] pb-16 lg:grid-cols-12 lg:items-center">
          <div className={activeVideo.aspect === '16:9' ? 'lg:col-span-5' : 'lg:col-span-7'}>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-accent-secondary">
                  {project.index}
                </span>
                <span className="h-px w-6 bg-accent-primary" />
                <span className="font-mono text-[11px] tracking-[0.18em] text-ink-secondary uppercase">
                  {project.categoryLabel[locale]}
                </span>
              </div>

              <h1 className="font-display mt-5 text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
                {project.title[locale]}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.summary[locale]}
              </p>

              {/* Metadata Grid */}
              <div className="mt-10 grid gap-6 border-y border-white/[0.08] py-6 sm:grid-cols-2">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                    {t.caseStudy.client}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-white">
                    {project.client[locale]}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                    {t.caseStudy.industry}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-white">
                    {project.industry[locale]}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                    {t.caseStudy.role}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-white">
                    {project.role[locale]}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                    {t.caseStudy.format} / {t.caseStudy.year}
                  </span>
                  <span className="mt-1 block font-mono text-sm text-accent-secondary">
                    {project.aspect} · {project.year}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Main Interactive Video Player */}
          <div
            className={`${
              activeVideo.aspect === '16:9'
                ? 'lg:col-span-7'
                : 'mx-auto w-full max-w-[340px] lg:col-span-5 lg:ms-auto'
            }`}
          >
            <div className="hud-corners rounded-sm border border-white/12 bg-[#101827]/70 p-2.5">
              <div className="mb-2 flex items-center justify-between px-1 font-mono text-[10px] text-ink-secondary">
                <span className="truncate pe-2 text-white/90">
                  {activeVideo.title[locale]}
                </span>
                <span className="shrink-0 text-accent-secondary">
                  {activeVideo.duration}
                </span>
              </div>

              <VideoPlayer
                slug={activeVideo.slug}
                vimeoId={activeVideo.vimeoId}
                aspect={activeVideo.aspect}
                title={activeVideo.title[locale]}
                priorityPoster
              />

              {activeVideo.isHighlightClip && (
                <p className="mt-2.5 flex items-center gap-1.5 px-1 text-[11px] text-ink-secondary">
                  <Clock className="h-3 w-3 shrink-0 text-accent-secondary" />
                  <span>
                    {t.caseStudy.highlightNote}{' '}
                    {activeVideo.masterDuration ? `(${activeVideo.masterDuration})` : ''}
                  </span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Multi-video Gallery Selector */}
        {project.videos.length > 1 && (
          <section className="border-b border-white/[0.08] py-14">
            <Reveal>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  {t.caseStudy.selectedVisuals}
                </h2>
                <p className="text-xs text-ink-secondary">
                  {t.caseStudy.selectClipHint}
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {project.videos.map((vid, idx) => {
                const isActive = idx === activeVideoIndex;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setActiveVideoIndex(idx);
                      window.scrollTo({ top: 140, behavior: 'smooth' });
                    }}
                    className={`group overflow-hidden rounded-sm border text-start transition-all ${
                      isActive
                        ? 'border-accent-primary bg-accent-primary/10'
                        : 'border-white/[0.08] bg-[#101827]/45 hover:border-accent-secondary/45'
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden bg-[#080B12] ${
                        vid.aspect === '16:9'
                          ? 'aspect-video'
                          : vid.aspect === '1:1'
                          ? 'aspect-square'
                          : 'aspect-[4/5]'
                      }`}
                    >
                      <img
                        src={getPosterSrc(vid.slug)}
                        alt={vid.title[locale]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#080B12]/30 opacity-85 transition-opacity group-hover:opacity-100">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm ${
                            isActive
                              ? 'border-accent-secondary bg-accent-primary text-white'
                              : 'border-white/30 bg-[#080B12]/70 text-white'
                          }`}
                        >
                          <Play className="ms-0.5 h-4 w-4 fill-current" />
                        </span>
                      </div>
                      <span className="absolute bottom-2 end-2 rounded-sm bg-[#080B12]/80 px-1.5 py-0.5 font-mono text-[10px] text-white">
                        {vid.duration}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <span className="font-mono text-[9px] tracking-[0.14em] text-accent-secondary uppercase">
                        {vid.tag[locale]}
                      </span>
                      <p className="mt-1 line-clamp-2 text-xs font-semibold text-white">
                        {vid.title[locale]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Narrative Details */}
        <section className="grid gap-12 border-b border-white/[0.08] py-16 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <Reveal>
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                {t.caseStudy.overview}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.overview[locale]}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                {t.caseStudy.creativeDirection}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.creativeDirection[locale]}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                {t.caseStudy.process}
              </h2>
              <ol className="mt-4 space-y-3">
                {project.productionProcess.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 rounded-sm border border-white/[0.07] bg-[#101827]/45 p-4 text-sm text-white/90"
                  >
                    <span className="font-mono text-xs text-accent-secondary">0{i + 1}</span>
                    <span>{step[locale]}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <Reveal className="editorial-card rounded-sm p-6">
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                {t.caseStudy.deliverables}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-white/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                    <span>{item[locale]}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="editorial-card rounded-sm p-6">
              <h2 className="font-mono text-[11px] tracking-[0.22em] text-accent-secondary uppercase">
                {t.caseStudy.tools}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.toolsUsed.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-sm border border-white/12 bg-[#080B12] px-3 py-1.5 text-xs text-white/90"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="py-20">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                {t.caseStudy.relatedProjects}
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
