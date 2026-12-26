'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useLanguage } from './LanguageProvider';

export function Preloader() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const alreadySeen = window.sessionStorage.getItem('an_preloader_seen');
    if (alreadySeen) return;

    setVisible(true);
    window.sessionStorage.setItem('an_preloader_seen', '1');
  }, []);

  useEffect(() => {
    if (!visible || !rootRef.current) return;

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        window.dispatchEvent(new CustomEvent('an:preloader-done'));
      },
    });

    tl.fromTo(
      logoRef.current,
      { opacity: 0, scale: 0.84, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: 'power3.out' }
    )
      .to(
        counter,
        {
          val: 100,
          duration: 0.65,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countRef.current) {
              countRef.current.textContent = `${Math.round(counter.val).toString().padStart(2, '0')}%`;
            }
          },
        },
        '-=0.15'
      )
      .fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.65, ease: 'power2.inOut' },
        '<'
      )
      .to(rootRef.current, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.55,
        ease: 'expo.inOut',
      });

    return () => {
      tl.kill();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-primary"
      aria-label="Loading"
    >
      <div className="relative flex flex-col items-center gap-6 px-6">
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-accent-primary/20 blur-2xl" />
          <img
            ref={logoRef}
            src="/brand/an-logo.png"
            alt="Ahmed Nagdy Monogram"
            width={64}
            height={76}
            className="an-logo-mark relative h-16 w-auto opacity-0"
          />
        </div>
        <div className="w-48">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-ink-secondary">
            <span>{t.preloader.loading}</span>
            <span ref={countRef} className="text-accent-secondary">
              00%
            </span>
          </div>
          <div className="h-[1px] w-full overflow-hidden bg-edge/12">
            <div
              ref={barRef}
              className="h-full w-full origin-left bg-gradient-to-r from-accent-primary to-accent-secondary"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
