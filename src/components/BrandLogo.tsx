import { useState } from 'react';
import { BRAND_ASSETS } from '../data/siteContent';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (variant === 'header') {
    return (
      <a
        href="#top"
        className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-warm-gold rounded-xs"
        aria-label="Source&Stock — Return to top"
      >
        {!imageFailed ? (
          <img
            src={BRAND_ASSETS.logoUrl}
            alt="Source&Stock"
            width={40}
            height={40}
            onError={() => setImageFailed(true)}
            className="h-9 md:h-10 w-auto aspect-square object-contain"
          />
        ) : (
          <span className="font-serif text-xl md:text-2xl font-semibold tracking-tight text-evergreen whitespace-nowrap">
            SOURCE<span className="text-warm-gold font-normal">&amp;</span>STOCK
          </span>
        )}
      </a>
    );
  }

  return (
    <a
      href="#top"
      className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-warm-gold rounded-xs"
      aria-label="Source&Stock — Return to top"
    >
      {!imageFailed ? (
        <span className="inline-flex items-center bg-warm-ivory px-4 py-2.5 rounded-xs">
          <img
            src={BRAND_ASSETS.logoUrl}
            alt="Source&Stock — Source. Stock. Sorted."
            width={40}
            height={40}
            onError={() => setImageFailed(true)}
            className="h-10 w-auto aspect-square object-contain"
          />
        </span>
      ) : (
        <span className="inline-flex flex-col">
          <span className="font-serif text-2xl font-semibold tracking-tight text-white">
            SOURCE<span className="text-warm-gold font-normal">&amp;</span>STOCK
          </span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-soft-sage/80 mt-1">
            Source. Stock. Sorted.
          </span>
        </span>
      )}
    </a>
  );
}
