'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { getPosterSrc, getVideoSrc } from '@/lib/site';
import { useLanguage } from './LanguageProvider';

interface VideoPlayerProps {
  slug: string;
  vimeoId?: string;
  aspect: '9:16' | '16:9' | '1:1';
  title: string;
  autoPlayMuted?: boolean;
  priorityPoster?: boolean;
  className?: string;
}

export function VideoPlayer({
  slug,
  vimeoId,
  aspect,
  title,
  autoPlayMuted = false,
  priorityPoster = false,
  className = '',
}: VideoPlayerProps) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(autoPlayMuted);
  const [isPlaying, setIsPlaying] = useState(autoPlayMuted);
  const [isMuted, setIsMuted] = useState(autoPlayMuted);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setLoaded(autoPlayMuted);
    setIsPlaying(autoPlayMuted);
    setProgress(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      if (autoPlayMuted) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [slug, autoPlayMuted]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (!loaded) {
      setLoaded(true);
      requestAnimationFrame(() => {
        v.load();
        v.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      });
      return;
    }
    if (v.paused) {
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleFullscreen = () => {
    const el = videoRef.current || containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if ('requestFullscreen' in el) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = Number(e.target.value);
    v.currentTime = (pct / 100) * v.duration;
    setProgress(pct);
  };

  const aspectClass =
    aspect === '16:9'
      ? 'aspect-video'
      : aspect === '1:1'
      ? 'aspect-square'
      : 'aspect-[9/16]';

  if (vimeoId) {
    return (
      <div className={`relative overflow-hidden rounded-sm border border-white/10 bg-[#080B12] ${aspectClass} ${className}`}>
        <iframe
          src={`https://player.vimeo.com/video/${vimeoId}?title=0&byline=0&portrait=0`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden rounded-sm border border-white/12 bg-[#080B12] ${aspectClass} ${className}`}
    >
      <video
        ref={videoRef}
        src={loaded ? getVideoSrc(slug) : undefined}
        poster={getPosterSrc(slug)}
        playsInline
        muted={isMuted}
        loop={autoPlayMuted}
        preload={autoPlayMuted ? 'metadata' : 'none'}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration) setProgress((v.currentTime / v.duration) * 100);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          if (!autoPlayMuted) setIsPlaying(false);
        }}
        className="h-full w-full object-cover"
        aria-label={title}
      >
        {priorityPoster ? null : null}
      </video>

      {/* Center Play Overlay when paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={t.caseStudy.playVideo}
          className="absolute inset-0 flex items-center justify-center bg-[#080B12]/35 transition-colors hover:bg-[#080B12]/20"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#080B12]/70 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-accent-secondary">
            <Play className="ms-0.5 h-6 w-6 fill-current" />
          </span>
        </button>
      )}

      {/* Click-to-pause transparent layer when playing */}
      {isPlaying && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={t.caseStudy.pauseVideo}
          className="absolute inset-x-0 bottom-12 top-0 cursor-pointer bg-transparent"
        />
      )}

      {/* Minimal Technical Control Bar (always LTR for consistent playback scrubbing) */}
      <div
        dir="ltr"
        className="absolute inset-x-0 bottom-0 z-10 flex items-center gap-2.5 bg-gradient-to-t from-[#080B12]/95 via-[#080B12]/75 to-transparent px-3 pb-3 pt-8"
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? t.caseStudy.pauseVideo : t.caseStudy.playVideo}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-white transition-colors hover:text-accent-secondary"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={progress}
          onChange={handleSeek}
          aria-label="Video progress"
          className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-accent-primary"
        />

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? t.caseStudy.unmuteVideo : t.caseStudy.muteVideo}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-white transition-colors hover:text-accent-secondary"
        >
          {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label={t.caseStudy.fullscreen}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-white transition-colors hover:text-accent-secondary"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
