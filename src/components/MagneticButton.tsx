'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    gsap.to(el, {
      x: relX * strength,
      y: relY * strength,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleLeave = () => {
    if (!wrapRef.current) return;
    gsap.to(wrapRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.45)' });
  };

  return (
    <div ref={wrapRef} onMouseMove={handleMove} onMouseLeave={handleLeave} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
