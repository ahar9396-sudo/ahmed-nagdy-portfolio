'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Film } from 'lucide-react';
import type { Project } from '@/lib/i18n/types';
import { getPosterSrc, getVideoSrc } from '@/lib/site';
import { useLanguage } from './LanguageProvider';

/**
 * Global coordinator ensuring only ONE project card previews video at a time.
 */
let activePreviewVideo: HTMLVideoElement | null = null;
let activeCancelCallback: (() => void) | null = null;

function stopActivePreview(except?: HTMLVideoElement | null) {
  if (activePreviewVideo && activePreviewVideo !== except) {
    activePreviewVideo.pause();
    activePreviewVideo.currentTime = 0;
    activePreviewVideo = null;
  }
  if (activeCancelCallback && !except) {
    const fn = activeCancelCallback;
    activeCancelCallback = null;
    fn();
  }
}

export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const { locale, t, isArabic } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [hovering, setHovering] = useState(false);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => {
    const videoEl = videoRef.current;
    return () => {
      clearHoverTimer();
      if (videoEl && activePreviewVideo === videoEl) {
        videoEl.pause();
        activePreviewVideo = null;
        activeCancelCallback = null;
      }
    };
  }, []);

  const handleEnter = () => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    clearHoverTimer();
    // 140ms hover intent prevents unnecessary downloads on fast pointer sweeps
    hoverTimerRef.current = window.setTimeout(() => {
      if (activeCancelCallback) {
        activeCancelCallback();
      }
      stopActivePreview(videoRef.current);
      setHovering(true);
      setShouldMountVideo(true);

      activeCancelCallback = () => {
        setHovering(false);
        const current = videoRef.current;
        if (current) {
          current.pause();
          current.currentTime = 0;
        }
      };

      requestAnimationFrame(() => {
        const v = videoRef.current;
        if (v) {
          v.muted = true;
          activePreviewVideo = v;
          v.play().catch(() => {});
        }
      });
    }, 140);
  };

  const handleLeave = () => {
    clearHoverTimer();
    setHovering(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
      if (activePreviewVideo === v) {
        activePreviewVideo = null;
        activeCancelCallback = null;
      }
    }
  };

  const assetWord = isArabic
    ? project.totalAssetsCount === 1
      ? 'مقطع'
      : project.totalAssetsCount === 2
      ? 'مقطعان'
      : project.totalAssetsCount <= 10
      ? 'مقاطع'
      : 'مقطعاً'
    : project.totalAssetsCount === 1
    ? t.projectsSection.reelSingular
    : t.projectsSection.reelsLabel;

  const focalClass = project.posterPosition || 'object-center';

  return (
    <Link
      href={`/projects/${project.slug}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onBlur={handleLeave}
      className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/[0.08] bg-[#101827]/45 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-accent-secondary/45 hover:bg-[#101827]/85 hover:shadow-[0_20px_50px_-24px_rgba(37,99,235,0.35)]"
    >
      {/* Media frame */}
      <div
        className={`relative overflow-hidden bg-[#080B12] ${
          featured && project.aspect === '16:9' ? 'aspect-video' : 'aspect-[4/5]'
        }`}
      >
        <img
          src={getPosterSrc(project.heroVideoSlug)}
          alt={project.title[locale]}
          loading="lazy"
          className={`h-full w-full ${focalClass} object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
            hovering ? 'opacity-90' : 'opacity-100'
          }`}
        />

        {shouldMountVideo && (
          <video
            ref={videoRef}
            src={getVideoSrc(project.heroVideoSlug)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onCanPlay={(e) => {
              if (hovering && e.currentTarget.paused) {
                activePreviewVideo = e.currentTarget;
                e.currentTarget.play().catch(() => {});
              }
            }}
            className={`absolute inset-0 h-full w-full ${focalClass} object-cover transition-opacity duration-500 ${
              hovering ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Gradient vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/90 via-transparent to-[#080B12]/55" />

        {/* Subtle blue edge sweep on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-accent-primary to-accent-secondary transition-transform duration-500 ease-out group-hover:scale-x-100 rtl:origin-right"
        />

        {/* Top HUD tags */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span className="border border-white/12 bg-[#080B12]/75 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-white/90 backdrop-blur-sm transition-colors group-hover:border-accent-secondary/45 group-hover:text-accent-secondary">
            {project.index}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/12 bg-[#080B12]/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-accent-secondary backdrop-blur-sm">
            <Film className="h-3 w-3 shrink-0" />
            <span>
              {project.totalAssetsCount} {assetWord}
            </span>
          </span>
        </div>

        {/* Bottom format hint */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3.5">
          <span dir="ltr" className="font-mono text-[10px] tracking-[0.14em] text-white/80">
            {project.aspect} · {project.year}
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#080B12]/70 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-accent-secondary group-hover:bg-accent-primary">
            <ArrowUpRight
              className={`h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 ${
                isArabic
                  ? '-scale-x-100 group-hover:-translate-x-0.5'
                  : 'group-hover:translate-x-0.5'
              }`}
            />
          </span>
        </div>
      </div>

      {/* Text meta */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="font-mono text-[10px] tracking-[0.14em] text-accent-secondary uppercase">
            {project.categoryLabel[locale]}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-accent-secondary">
            {project.title[locale]}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
            {project.summary[locale]}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs font-medium text-white/80 transition-colors group-hover:text-white">
          <span>{t.projectsSection.viewCaseStudy}</span>
          <span className="font-mono text-[10px] text-ink-muted">
            {project.toolsUsed.length} {t.projectsSection.toolsLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}
