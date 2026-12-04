import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { TRUST_PRINCIPLES } from '../data/siteContent';

interface CardTheme {
  surface: string;
  border: string;
  heading: string;
  body: string;
  accent: string;
  nodeBg: string;
}

const MOBILE_CARD_THEMES: CardTheme[] = [
  {
    // 01 — Warm Ivory
    surface: 'bg-[#F6F5F0]',
    border: 'border-[#E6E9E5]',
    heading: 'text-[#03382D]',
    body: 'text-[#242C28]/85',
    accent: '#C69A3D',
    nodeBg: 'bg-[#F6F5F0] text-[#03382D] border-[#C69A3D]',
  },
  {
    // 02 — Soft Sage
    surface: 'bg-[#E8EFEA]',
    border: 'border-[#CFDDD3]',
    heading: 'text-[#03382D]',
    body: 'text-[#242C28]/85',
    accent: '#064735',
    nodeBg: 'bg-[#E8EFEA] text-[#03382D] border-[#064735]/40',
  },
  {
    // 03 — Warm Gold Tint
    surface: 'bg-[#F4EAD2]',
    border: 'border-[#E3CFA0]',
    heading: 'text-[#242C28]',
    body: 'text-[#242C28]/85',
    accent: '#8C661A',
    nodeBg: 'bg-[#F4EAD2] text-[#242C28] border-[#C69A3D]',
  },
  {
    // 04 — Muted Lavender
    surface: 'bg-[#ECEAF2]',
    border: 'border-[#D7D2E3]',
    heading: 'text-[#242C28]',
    body: 'text-[#242C28]/85',
    accent: '#5B5175',
    nodeBg: 'bg-[#ECEAF2] text-[#242C28] border-[#5B5175]/40',
  },
  {
    // 05 — Soft Terracotta
    surface: 'bg-[#F3E5DE]',
    border: 'border-[#E2C9BD]',
    heading: 'text-[#242C28]',
    body: 'text-[#242C28]/85',
    accent: '#9A5138',
    nodeBg: 'bg-[#F3E5DE] text-[#242C28] border-[#9A5138]/40',
  },
  {
    // 06 — Warm Ivory & Gold Highlight
    surface: 'bg-[#F6F5F0]',
    border: 'border-[#C69A3D]/55',
    heading: 'text-[#03382D]',
    body: 'text-[#242C28]/85',
    accent: '#064735',
    nodeBg: 'bg-[#C69A3D] text-[#03382D] border-[#C69A3D]',
  },
];

function HandDrawnDoodle({ index, color }: { index: string; color: string }) {
  switch (index) {
    case '01':
      // Delicate curved dialogue arcs + four-point editorial star
      return (
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 18C6.5 11.5 12.5 8 19.5 8.5C22.5 8.7 25 9.8 27 11.5"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 21C11 16.5 15.5 14 20.5 14.3"
            stroke={color}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M30 4L31 7.2L34.2 8.2L31 9.2L30 12.4L29 9.2L25.8 8.2L29 7.2L30 4Z"
            stroke={color}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case '02':
      // Organic botanical stem + sparkle tick
      return (
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 23C10.5 14 17.5 8.5 27.5 6.5C25.5 15.5 19.5 21.5 9.5 22.5"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 23.5C13.5 18 19 13.5 24.5 9.5"
            stroke={color}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M29.5 15.5L30.3 17.7L32.5 18.5L30.3 19.3L29.5 21.5L28.7 19.3L26.5 18.5L28.7 17.7L29.5 15.5Z"
            stroke={color}
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        </svg>
      );
    case '03':
      // Open hand-drawn circle + confident checkmark
      return (
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M26.5 9.5C24.5 5.8 20.4 4 16 4.5C10.2 5.2 6.5 10.2 7.2 15.8C7.9 21.2 12.8 24.6 18.4 23.8C23.4 23.1 26.8 19.4 27.5 14.8"
            stroke={color}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M12.5 14.5L16.2 18L24.5 9"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case '04':
      // Three hand-drawn list strokes + editorial star
      return (
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 8.5H21.5M6 14.5H25M6 20.5H18.5"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M29 5.5L29.9 8.1L32.5 9L29.9 9.9L29 12.5L28.1 9.9L25.5 9L28.1 8.1L29 5.5Z"
            stroke={color}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case '05':
      // Flowing hand-drawn directional journey arc + arrow tip
      return (
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 19.5C9.5 10 19 8.5 29.5 13.5"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M24.8 9.2L30.2 13.7L24.2 17"
            stroke={color}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 22.5C10.5 21 14 20.8 17.5 21.5"
            stroke={color}
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      );
    default:
      // 06 — Warm radiating star + subtle curved underline
      return (
        <svg
          width="36"
          height="28"
          viewBox="0 0 36 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 3.5L20 10.2L26.8 12.2L20 14.2L18 21L16 14.2L9.2 12.2L16 10.2L18 3.5Z"
            stroke={color}
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M8 24C14.5 21.8 21.5 21.8 28 24"
            stroke={color}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function MobileTrustJourney() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const trackLeft = track.scrollLeft;
      const trackCenter = trackLeft + track.clientWidth * 0.42;

      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const cardCenter = el.offsetLeft + el.offsetWidth / 2;
        const dist = Math.abs(cardCenter - trackCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToCard = (idx: number) => {
    const track = trackRef.current;
    const target = cardRefs.current[idx];
    if (!track || !target) return;

    track.scrollTo({
      left: Math.max(0, target.offsetLeft - 24),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="md:hidden">
      {/* Mobile Header on Deep Evergreen Canvas */}
      <div className="px-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
            Service Standards
          </p>
          <span className="font-serif text-sm text-soft-sage/85 tabular-nums">
            0{activeIndex + 1} / 0{TRUST_PRINCIPLES.length}
          </span>
        </div>

        <h2 className="mt-2.5 font-serif text-[2rem] leading-[1.08] font-medium text-white">
          Good service begins with trust.
        </h2>

        <p className="mt-3 text-sm leading-[1.65] text-soft-sage/85">
          Handing your shopping list to someone else requires confidence. Our approach is
          built on clear communication, upfront confirmation, and careful coordination.
        </p>

        {/* Subtle Swipe Cue */}
        <div className="mt-5 flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-warm-gold/95">
          <span>Swipe across</span>
          <svg
            width="28"
            height="12"
            viewBox="0 0 28 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 6H25.5M21.5 2L26 6L21.5 10"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Horizontal Connected Journey Track */}
      <div
        ref={trackRef}
        role="region"
        aria-label="Source&Stock service standards"
        className="mt-5 flex overflow-x-auto snap-x snap-mandatory scroll-pl-6 pl-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex gap-4 pr-6">
          {TRUST_PRINCIPLES.map((principle, idx) => {
            const theme = MOBILE_CARD_THEMES[idx % MOBILE_CARD_THEMES.length];
            const hasNext = idx < TRUST_PRINCIPLES.length - 1;

            return (
              <div
                key={principle.index}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="relative flex-none w-[78vw] max-w-[300px] snap-start flex flex-col"
              >
                {/* Journey Node Marker + Connecting Line to Next Node */}
                <div className="relative z-10 mb-3 flex items-center">
                  <span
                    className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-serif text-sm font-semibold tabular-nums shadow-xs ${theme.nodeBg}`}
                  >
                    {principle.index}
                  </span>

                  {hasNext && (
                    <div
                      aria-hidden="true"
                      className="flex-1 flex items-center pl-2 -mr-4"
                    >
                      <span className="h-px w-full bg-warm-gold/55" />
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        className="shrink-0 -ml-1 text-warm-gold/80"
                      >
                        <path
                          d="M2 1.5L6.5 5L2 8.5"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Colored Standard Card */}
                <article
                  className={`flex-1 flex flex-col justify-between border p-5 min-h-[220px] ${theme.surface} ${theme.border}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className="font-serif text-xs uppercase tracking-[0.18em] font-semibold tabular-nums"
                        style={{ color: theme.accent }}
                      >
                        Standard {principle.index}
                      </span>
                      <HandDrawnDoodle index={principle.index} color={theme.accent} />
                    </div>

                    <h3
                      className={`mt-3 font-serif text-2xl leading-[1.15] font-medium ${theme.heading}`}
                    >
                      {principle.title}
                    </h3>

                    <p className={`mt-3 text-sm leading-[1.65] ${theme.body}`}>
                      {principle.description}
                    </p>
                  </div>

                  {/* Hand-drawn subtle footer stroke */}
                  <div className="mt-5 pt-3 border-t border-black/8 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-charcoal/60 tabular-nums">
                      {hasNext ? `Next · 0${idx + 2}` : '06 · Complete'}
                    </span>
                    <svg
                      width="24"
                      height="8"
                      viewBox="0 0 24 8"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M1 5.5C7 2.5 16 2.5 23 5"
                        stroke={theme.accent}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                    </svg>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tappable Hairline Step Segments for Quick Touch Access (including item 06) */}
      <div
        className="mt-5 px-6 flex items-center gap-2"
        role="group"
        aria-label="Jump to service standard"
      >
        {TRUST_PRINCIPLES.map((principle, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={principle.index}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`View standard ${principle.index}: ${principle.title}`}
              aria-current={isActive ? 'step' : undefined}
              className="group py-2 flex-1 focus-visible:outline-2 focus-visible:outline-warm-gold"
            >
              <span
                className={`block h-[3px] w-full transition-colors duration-200 ${
                  isActive
                    ? 'bg-warm-gold'
                    : 'bg-warm-ivory/25 group-hover:bg-warm-ivory/50'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
