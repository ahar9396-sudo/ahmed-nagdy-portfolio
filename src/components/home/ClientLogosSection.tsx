'use client';

import { useLanguage } from '@/components/LanguageProvider';
import { Reveal } from '@/components/Reveal';

const CLIENT_LOGOS = [
  { file: 'al-fursan-al-arab.png', alt: 'Al Fursan Al Arab', sizeClass: 'h-9 sm:h-11' },
  { file: 'mashhour-eye-experts.png', alt: 'Mashhour Eye Experts', sizeClass: 'h-9 sm:h-11' },
  { file: 'hexol.png', alt: 'HEXOL Lubricant Oil', sizeClass: 'h-9 sm:h-11' },
  { file: 'next-day.png', alt: 'NEXT DAY', sizeClass: 'h-8 sm:h-10' },
  { file: 'diamond-glare.png', alt: 'Diamond Glare', sizeClass: 'h-9 sm:h-11' },
  { file: 'almutawiroon-center.png', alt: 'The Ideal Almutawiroon Center', sizeClass: 'h-8 sm:h-10' },
  { file: 'miad-alonazi.png', alt: 'Dr. Miad Alonazi', sizeClass: 'h-8 sm:h-10' },
  { file: 'bayariq-al-nahda.png', alt: 'Bayariq Al-Nahda Co.', sizeClass: 'h-10 sm:h-12' },
  { file: 'lina-alrehaili.png', alt: 'Lina Alrehaili', sizeClass: 'h-9 sm:h-11' },
  { file: 'bioearth.png', alt: 'BioEarth Global', sizeClass: 'h-7 sm:h-9' },
  { file: 'trend-up.png', alt: 'Trend Up', sizeClass: 'h-6 sm:h-7' },
  { file: 'kasa.png', alt: 'Kasa', sizeClass: 'h-9 sm:h-11' },
  { file: 'hospitality-mark.png', alt: 'Hospitality Brand', sizeClass: 'h-10 sm:h-12' },
  { file: 'abstract-emblem.png', alt: 'Client Brand Emblem', sizeClass: 'h-10 sm:h-12' },
];

export function ClientLogosSection() {
  const { t } = useLanguage();

  return (
    <section
      id="clients"
      aria-label={t.clientsSection.heading}
      className="relative scroll-mt-24 overflow-hidden border-t border-edge/10 bg-bg-primary py-16 transition-colors duration-300 lg:py-20"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex flex-col items-center text-center">
          <h2 className="font-display text-xl font-bold text-ink-primary sm:text-2xl">
            {t.clientsSection.heading}
          </h2>
        </Reveal>
      </div>

      {/* Seamless infinite monochrome white marquee (always LTR track for smooth continuous loop) */}
      <div
        dir="ltr"
        className="logo-marquee-viewport logo-marquee-mask relative mx-auto max-w-[1600px] overflow-hidden py-4"
      >
        <div className="logo-marquee-track items-center">
          {/* Primary sequence */}
          <ul className="flex shrink-0 items-center gap-14 pe-14 sm:gap-20 sm:pe-20">
            {CLIENT_LOGOS.map((logo) => (
              <li key={`a-${logo.file}`} className="flex shrink-0 items-center justify-center">
                <img
                  src={`/brand/clients/${logo.file}`}
                  alt={logo.alt}
                  loading="lazy"
                  className={`client-logo-img ${logo.sizeClass} w-auto max-w-[148px] object-contain opacity-75 transition-opacity duration-300 hover:opacity-100`}
                />
              </li>
            ))}
          </ul>

          {/* Cloned sequence for seamless infinite leftward loop (hidden from screen readers & reduced-motion) */}
          <ul
            aria-hidden="true"
            className="logo-marquee-clone flex shrink-0 items-center gap-14 pe-14 sm:gap-20 sm:pe-20"
          >
            {CLIENT_LOGOS.map((logo) => (
              <li key={`b-${logo.file}`} className="flex shrink-0 items-center justify-center">
                <img
                  src={`/brand/clients/${logo.file}`}
                  alt=""
                  loading="lazy"
                  className={`client-logo-img ${logo.sizeClass} w-auto max-w-[148px] object-contain opacity-75 transition-opacity duration-300 hover:opacity-100`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
