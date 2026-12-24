'use client';

import { useEffect, useRef } from 'react';

/**
 * Lightweight 3D-feel perspective point field for subtle CINEMATIC + TECH depth.
 * Runs at low particle count with mouse parallax and automatically disables on
 * prefers-reduced-motion or hidden tabs — zero Three.js bundle overhead.
 */
export function AmbientGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const points = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 197.3) % 100) / 100,
      y: ((i * 131.7) % 100) / 100,
      z: 0.3 + ((i * 73) % 70) / 100,
      vx: (((i % 5) - 2) * 0.00008),
      vy: (((i % 3) - 1) * 0.00006),
      size: 1 + (i % 2) * 0.7,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Update positions & draw faint connections
      const coords = points.map((p) => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const px = p.x * width + pointer.x * p.z * 26;
        const py = p.y * height + pointer.y * p.z * 18;
        return { px, py, z: p.z, size: p.size };
      });

      for (let i = 0; i < coords.length; i++) {
        const a = coords[i];
        ctx.fillStyle = `rgba(96, 165, 250, ${0.12 + a.z * 0.22})`;
        ctx.beginPath();
        ctx.arc(a.px, a.py, a.size, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < coords.length; j++) {
          const b = coords[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.strokeStyle = `rgba(37, 99, 235, ${(1 - dist / 145) * 0.14})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
