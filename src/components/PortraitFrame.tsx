import React from 'react';

interface PortraitFrameProps {
  alt: string;
  priority?: boolean;
  className?: string;
}

/**
 * Clean rounded portrait presentation using the original supplied photo,
 * framed solely by two AN brand-blue corner brackets (top-left & bottom-right).
 */
export function PortraitFrame({
  alt,
  priority = false,
  className = '',
}: PortraitFrameProps) {
  return (
    <div className={`relative mx-auto w-full max-w-[400px] p-3 sm:p-3.5 ${className}`}>
      {/* Decorative AN blue bracket — top-left (outside image edge, contained within padding) */}
      <span
        aria-hidden="true"
        className="portrait-corner-bracket pointer-events-none absolute left-0 top-0 h-14 w-14 rounded-tl-[28px] border-l-[2px] border-t-[2px] sm:h-16 sm:w-16"
      />
      {/* Decorative AN blue bracket — bottom-right (outside image edge, contained within padding) */}
      <span
        aria-hidden="true"
        className="portrait-corner-bracket pointer-events-none absolute bottom-0 right-0 h-14 w-14 rounded-br-[28px] border-b-[2px] border-r-[2px] sm:h-16 sm:w-16"
      />

      <div className="overflow-hidden rounded-[22px] bg-bg-secondary shadow-[0_22px_50px_-28px_rgba(0,0,0,0.55)]">
        <img
          src="/brand/ahmed-portrait.webp"
          alt={alt}
          width={768}
          height={1239}
          loading={priority ? 'eager' : 'lazy'}
          className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}
