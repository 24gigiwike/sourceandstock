import { useState } from 'react';
import { ChevronDown, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_IDENTITY_CONTENT, type SourceCoreValue } from '../data/siteContent';

interface ValueVisualStyle {
  gridSpan: string;
  surface: string;
  letterColor: string;
  indexColor: string;
  titleColor: string;
  bodyColor: string;
  dividerColor: string;
  accentStroke: string;
  toggleColor: string;
  layoutVariant: 'horizontal-split' | 'monogram-top' | 'ruled-split';
}

const VALUE_VISUAL_STYLES: Record<SourceCoreValue['letter'], ValueVisualStyle> = {
  S: {
    gridSpan: 'lg:col-span-7',
    surface: 'bg-evergreen text-warm-ivory border border-evergreen',
    letterColor: 'text-warm-gold',
    indexColor: 'text-warm-gold/90',
    titleColor: 'text-white',
    bodyColor: 'text-warm-ivory/90',
    dividerColor: 'border-warm-ivory/15',
    accentStroke: '#C69A3D',
    toggleColor: 'text-warm-gold border-warm-gold/40',
    layoutVariant: 'horizontal-split',
  },
  O: {
    gridSpan: 'lg:col-span-5',
    surface: 'bg-soft-sage text-deep-green border border-[#D2DFD6]',
    letterColor: 'text-evergreen',
    indexColor: 'text-evergreen/75',
    titleColor: 'text-deep-green',
    bodyColor: 'text-charcoal/85',
    dividerColor: 'border-evergreen/15',
    accentStroke: '#064735',
    toggleColor: 'text-evergreen border-evergreen/25',
    layoutVariant: 'monogram-top',
  },
  U: {
    gridSpan: 'lg:col-span-5',
    surface: 'bg-warm-ivory text-charcoal border border-border-grey',
    letterColor: 'text-warm-gold',
    indexColor: 'text-muted-grey',
    titleColor: 'text-evergreen',
    bodyColor: 'text-charcoal/85',
    dividerColor: 'border-border-grey',
    accentStroke: '#C69A3D',
    toggleColor: 'text-evergreen border-evergreen/25',
    layoutVariant: 'ruled-split',
  },
  R: {
    gridSpan: 'lg:col-span-7',
    surface: 'bg-[#ECEAF2] text-charcoal border border-[#D8D3E4]',
    letterColor: 'text-[#4E4566]',
    indexColor: 'text-[#5B5175]',
    titleColor: 'text-[#242C28]',
    bodyColor: 'text-charcoal/85',
    dividerColor: 'border-[#5B5175]/15',
    accentStroke: '#5B5175',
    toggleColor: 'text-[#4E4566] border-[#5B5175]/30',
    layoutVariant: 'horizontal-split',
  },
  C: {
    gridSpan: 'lg:col-span-6',
    surface: 'bg-[#F4E6DF] text-charcoal border border-[#E4CCC0]',
    letterColor: 'text-[#8E4932]',
    indexColor: 'text-[#9A5138]',
    titleColor: 'text-[#242C28]',
    bodyColor: 'text-charcoal/85',
    dividerColor: 'border-[#9A5138]/18',
    accentStroke: '#9A5138',
    toggleColor: 'text-[#8E4932] border-[#9A5138]/30',
    layoutVariant: 'monogram-top',
  },
  E: {
    gridSpan: 'lg:col-span-6',
    surface: 'bg-[#F4EAD2] text-charcoal border border-[#E3CFA0]',
    letterColor: 'text-evergreen',
    indexColor: 'text-[#8C661A]',
    titleColor: 'text-deep-green',
    bodyColor: 'text-charcoal/85',
    dividerColor: 'border-[#8C661A]/20',
    accentStroke: '#8C661A',
    toggleColor: 'text-[#6E4F12] border-[#8C661A]/35',
    layoutVariant: 'ruled-split',
  },
};

function ValueEditorialAccent({
  letter,
  stroke,
}: {
  letter: SourceCoreValue['letter'];
  stroke: string;
}) {
  switch (letter) {
    case 'S':
      return (
        <svg width="42" height="14" viewBox="0 0 42 14" fill="none" aria-hidden="true">
          <path
            d="M1 9.5C11 4.5 24 4.5 34 8.5"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M38 2.5L38.8 5L41.3 5.8L38.8 6.6L38 9.1L37.2 6.6L34.7 5.8L37.2 5L38 2.5Z"
            stroke={stroke}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'O':
      return (
        <svg width="32" height="24" viewBox="0 0 32 24" fill="none" aria-hidden="true">
          <path
            d="M23 7.5C21 4 16.8 2.5 12.6 3.2C7.4 4 4 8.5 4.7 13.6C5.4 18.7 10.2 21.8 15.4 20.9C19.8 20.1 22.8 16.9 23.6 12.6"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'U':
      return (
        <svg width="36" height="16" viewBox="0 0 36 16" fill="none" aria-hidden="true">
          <path
            d="M2 9.5L6.5 13.5L16.5 3.5"
            stroke={stroke}
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 12.5H34"
            stroke={stroke}
            strokeWidth="1.15"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      );
    case 'R':
      return (
        <svg width="40" height="14" viewBox="0 0 40 14" fill="none" aria-hidden="true">
          <path
            d="M1 5.5H27M1 10H19"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle cx="34" cy="5.5" r="2.2" stroke={stroke} strokeWidth="1.2" />
        </svg>
      );
    case 'C':
      return (
        <svg width="36" height="16" viewBox="0 0 36 16" fill="none" aria-hidden="true">
          <path
            d="M2 11.5C9.5 4.5 21 4 31 8.5"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M27.5 5.2L32 8.7L26.8 11.2"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'E':
      return (
        <svg width="38" height="16" viewBox="0 0 38 16" fill="none" aria-hidden="true">
          <path
            d="M2 12.5C11 9.5 22 9.5 31 12"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M33.5 2.5L34.3 5L36.8 5.8L34.3 6.6L33.5 9.1L32.7 6.6L30.2 5.8L32.7 5L33.5 2.5Z"
            stroke={stroke}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function BrandIdentitySection() {
  const { brandTitle, brandTagline, mission, vision, valuesHeading, values } =
    BRAND_IDENTITY_CONTENT;

  const [missionExpanded, setMissionExpanded] = useState(false);
  const [visionExpanded, setVisionExpanded] = useState(false);
  const [openValues, setOpenValues] = useState<Record<string, boolean>>({});

  // Verbatim split of the approved Mission statement (first sentence preview + second sentence revealed)
  const missionSplitIndex = mission.body.indexOf('. ');
  const missionPreview =
    missionSplitIndex >= 0 ? mission.body.slice(0, missionSplitIndex + 1) : mission.body;
  const missionRemainder =
    missionSplitIndex >= 0 ? mission.body.slice(missionSplitIndex + 2) : '';

  // Verbatim preview phrase for Vision (full approved sentence shown verbatim when expanded)
  const visionSplitIndex = vision.body.indexOf(', ');
  const visionPreview =
    visionSplitIndex >= 0 ? `${vision.body.slice(0, visionSplitIndex)}…` : vision.body;

  const toggleValue = (letter: string) => {
    setOpenValues((prev) => ({ ...prev, [letter]: !prev[letter] }));
  };

  return (
    <section
      id="brand-identity"
      className="bg-white py-20 md:py-28 border-b border-border-grey"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* 1. Opening Brand Identity */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pb-14 md:pb-20 border-b border-border-grey text-center"
        >
          <div className="mx-auto mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-warm-gold/75" aria-hidden="true" />
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path
                d="M5 0.5L6.1 3.9L9.5 5L6.1 6.1L5 9.5L3.9 6.1L0.5 5L3.9 3.9L5 0.5Z"
                fill="#C69A3D"
              />
            </svg>
            <span className="h-px w-8 bg-warm-gold/75" aria-hidden="true" />
          </div>

          <h2 className="font-serif text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06] font-medium tracking-[0.06em] text-evergreen">
            {brandTitle}
          </h2>

          <p className="mt-4 font-serif italic text-xl md:text-2xl tracking-wide text-deep-green">
            <span className="border-b border-warm-gold/80 pb-1">{brandTagline}</span>
          </p>
        </motion.div>

        {/* 2. Contrasting Mission & Vision Panels with Progressive Disclosure */}
        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 items-stretch border border-border-grey">
          {/* OUR MISSION — Deep Evergreen Panel */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-deep-green text-warm-ivory p-8 sm:p-10 lg:p-14 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-warm-ivory/15">
                <span className="font-serif text-sm tracking-[0.2em] text-warm-gold tabular-nums">
                  01
                </span>
                <span className="h-px w-12 bg-warm-gold/70" aria-hidden="true" />
              </div>

              <h3 className="mt-7 font-serif text-3xl md:text-[2.25rem] leading-[1.12] font-medium text-white">
                {mission.heading}
              </h3>

              <div className="mt-5 max-w-lg text-base md:text-[17px] leading-[1.8] text-warm-ivory/90">
                <p>{missionPreview}</p>

                {missionRemainder && (
                  <div
                    id="mission-full-statement"
                    role="region"
                    aria-label="Complete mission statement"
                    aria-hidden={!missionExpanded}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      missionExpanded
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 invisible'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-4">{missionRemainder}</p>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setMissionExpanded((prev) => !prev)}
                aria-expanded={missionExpanded}
                aria-controls="mission-full-statement"
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-warm-gold border-b border-warm-gold/60 pb-1 hover:text-white hover:border-white transition-colors min-h-[40px] focus-visible:outline-2 focus-visible:outline-warm-gold"
              >
                <span>{missionExpanded ? 'Show less' : 'Read more'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                    missionExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-10 pt-5 border-t border-warm-ivory/15 flex items-center justify-between">
              <span className="h-px w-16 bg-warm-gold/60" aria-hidden="true" />
              <svg width="28" height="10" viewBox="0 0 28 10" fill="none" aria-hidden="true">
                <path
                  d="M1 7C8.5 3 19.5 3 27 7"
                  stroke="#C69A3D"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.75"
                />
              </svg>
            </div>
          </motion.article>

          {/* OUR VISION — Warm Ivory Panel */}
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="bg-warm-ivory text-evergreen p-8 sm:p-10 lg:p-14 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border-grey"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-border-grey">
                <span className="font-serif text-sm tracking-[0.2em] text-evergreen/75 tabular-nums">
                  02
                </span>
                <span className="h-px w-12 bg-evergreen/35" aria-hidden="true" />
              </div>

              <h3 className="mt-7 font-serif text-3xl md:text-[2.25rem] leading-[1.12] font-medium text-evergreen">
                {vision.heading}
              </h3>

              <div className="mt-5 max-w-lg text-base md:text-[17px] leading-[1.8] text-charcoal/85">
                {!visionExpanded ? (
                  <p>{visionPreview}</p>
                ) : null}

                <div
                  id="vision-full-statement"
                  role="region"
                  aria-label="Complete vision statement"
                  aria-hidden={!visionExpanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    visionExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0 invisible'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p>{vision.body}</p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setVisionExpanded((prev) => !prev)}
                aria-expanded={visionExpanded}
                aria-controls="vision-full-statement"
                className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-evergreen border-b border-warm-gold/75 pb-1 hover:text-deep-green hover:border-evergreen transition-colors min-h-[40px] focus-visible:outline-2 focus-visible:outline-warm-gold"
              >
                <span>{visionExpanded ? 'Show less' : 'Read more'}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                    visionExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="mt-10 pt-5 border-t border-border-grey flex items-center justify-between">
              <span className="h-px w-16 bg-evergreen/35" aria-hidden="true" />
              <svg width="28" height="10" viewBox="0 0 28 10" fill="none" aria-hidden="true">
                <path
                  d="M1 7C8.5 3 19.5 3 27 7"
                  stroke="#064735"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.55"
                />
              </svg>
            </div>
          </motion.article>
        </div>

        {/* 3. Core Values — SOURCE (Interactive Progressive Disclosure) */}
        <div className="mt-20 md:mt-24">
          {/* Header with Subtle S·O·U·R·C·E Acrostic Index */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border-grey">
            <div>
              <h3 className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.1] font-medium text-evergreen">
                {valuesHeading}
              </h3>
              <p className="mt-2.5 text-sm text-muted-grey">
                Select any value to read its full meaning.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="flex items-center gap-3 font-serif text-xl md:text-2xl tracking-[0.22em] text-warm-gold"
            >
              <span>S</span>
              <span className="text-border-grey">·</span>
              <span>O</span>
              <span className="text-border-grey">·</span>
              <span>U</span>
              <span className="text-border-grey">·</span>
              <span>R</span>
              <span className="text-border-grey">·</span>
              <span>C</span>
              <span className="text-border-grey">·</span>
              <span>E</span>
            </div>
          </div>

          {/* Mobile (<768px): Compact Tap-to-Expand Monogram Rows */}
          <div className="mt-8 space-y-3 md:hidden">
            {values.map((item) => {
              const style = VALUE_VISUAL_STYLES[item.letter];
              const isOpen = Boolean(openValues[item.letter]);
              const panelId = `source-value-mobile-${item.letter}`;

              return (
                <article key={item.index} className={style.surface}>
                  <button
                    type="button"
                    onClick={() => toggleValue(item.letter)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full p-5 text-left focus-visible:outline-2 focus-visible:outline-warm-gold focus-visible:outline-offset-[-2px]"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 shrink-0 flex flex-col items-start pr-3 border-r ${style.dividerColor}`}
                      >
                        <span
                          className={`font-serif text-[2.5rem] leading-[0.9] font-medium ${style.letterColor}`}
                        >
                          {item.letter}
                        </span>
                        <span
                          className={`mt-1.5 font-serif text-xs tracking-[0.18em] tabular-nums ${style.indexColor}`}
                        >
                          {item.index}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 flex items-center justify-between gap-3">
                        <h4
                          className={`font-serif text-[1.45rem] leading-[1.15] font-medium ${style.titleColor}`}
                        >
                          {item.title}
                        </h4>

                        <span
                          aria-hidden="true"
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${style.toggleColor}`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </div>
                    </div>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-label={`${item.title} description`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 invisible'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className={`px-5 pb-5 pt-3 border-t ${style.dividerColor}`}>
                        <p className={`text-sm leading-[1.65] ${style.bodyColor}`}>
                          {item.description}
                        </p>
                        <div className="mt-3">
                          <ValueEditorialAccent
                            letter={item.letter}
                            stroke={style.accentStroke}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Tablet & Desktop (>=768px): Varied 12-Column Editorial Composition */}
          <div className="mt-10 hidden md:grid md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
            {values.map((item, idx) => {
              const style = VALUE_VISUAL_STYLES[item.letter];
              const isOpen = Boolean(openValues[item.letter]);
              const panelId = `source-value-desktop-${item.letter}`;

              return (
                <motion.article
                  key={item.index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`${style.gridSpan} ${style.surface}`}
                >
                  <button
                    type="button"
                    onClick={() => toggleValue(item.letter)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full p-8 lg:p-10 text-left focus-visible:outline-2 focus-visible:outline-warm-gold focus-visible:outline-offset-[-2px] cursor-pointer"
                  >
                    {style.layoutVariant === 'horizontal-split' && (
                      <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-8">
                        <div className="flex lg:flex-col justify-between items-baseline lg:items-start lg:w-24 shrink-0 pb-4 lg:pb-0 border-b lg:border-b-0 border-current/10">
                          <span
                            className={`font-serif text-[4.25rem] lg:text-[5rem] leading-[0.82] font-medium ${style.letterColor}`}
                          >
                            {item.letter}
                          </span>
                          <span
                            className={`font-serif text-sm tracking-[0.2em] tabular-nums lg:mt-4 ${style.indexColor}`}
                          >
                            {item.index}
                          </span>
                        </div>

                        <div
                          className={`flex-1 flex items-center justify-between gap-4 lg:pl-7 lg:border-l ${style.dividerColor}`}
                        >
                          <div>
                            <h4
                              className={`font-serif text-2xl lg:text-[1.85rem] leading-[1.15] font-medium ${style.titleColor}`}
                            >
                              {item.title}
                            </h4>
                            <span
                              className={`mt-2 inline-block text-xs uppercase tracking-[0.16em] ${style.indexColor}`}
                            >
                              {isOpen ? 'Show less' : 'Read more'}
                            </span>
                          </div>

                          <div className="flex items-center gap-4 shrink-0">
                            <ValueEditorialAccent
                              letter={item.letter}
                              stroke={style.accentStroke}
                            />
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${style.toggleColor}`}
                            >
                              {isOpen ? (
                                <Minus className="h-4 w-4" />
                              ) : (
                                <Plus className="h-4 w-4" />
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {style.layoutVariant === 'monogram-top' && (
                      <div>
                        <div
                          className={`flex items-start justify-between gap-4 pb-5 border-b ${style.dividerColor}`}
                        >
                          <span
                            className={`font-serif text-[4rem] lg:text-[4.5rem] leading-[0.82] font-medium ${style.letterColor}`}
                          >
                            {item.letter}
                          </span>
                          <div className="flex flex-col items-end gap-2.5">
                            <span
                              className={`font-serif text-sm tracking-[0.2em] tabular-nums ${style.indexColor}`}
                            >
                              {item.index}
                            </span>
                            <ValueEditorialAccent
                              letter={item.letter}
                              stroke={style.accentStroke}
                            />
                          </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-4">
                          <div>
                            <h4
                              className={`font-serif text-2xl lg:text-[1.8rem] leading-[1.15] font-medium ${style.titleColor}`}
                            >
                              {item.title}
                            </h4>
                            <span
                              className={`mt-2 inline-block text-xs uppercase tracking-[0.16em] ${style.indexColor}`}
                            >
                              {isOpen ? 'Show less' : 'Read more'}
                            </span>
                          </div>

                          <span
                            aria-hidden="true"
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${style.toggleColor}`}
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </div>
                      </div>
                    )}

                    {style.layoutVariant === 'ruled-split' && (
                      <div>
                        <div className="flex items-baseline justify-between gap-4">
                          <span
                            className={`font-serif text-sm tracking-[0.2em] tabular-nums ${style.indexColor}`}
                          >
                            {item.index}
                          </span>
                          <ValueEditorialAccent
                            letter={item.letter}
                            stroke={style.accentStroke}
                          />
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-5 min-w-0">
                            <span
                              className={`font-serif text-[4rem] lg:text-[4.5rem] leading-[0.82] font-medium shrink-0 ${style.letterColor}`}
                            >
                              {item.letter}
                            </span>
                            <div
                              className={`pl-5 border-l ${style.dividerColor} min-w-0`}
                            >
                              <h4
                                className={`font-serif text-2xl lg:text-[1.8rem] leading-[1.15] font-medium ${style.titleColor}`}
                              >
                                {item.title}
                              </h4>
                              <span
                                className={`mt-2 inline-block text-xs uppercase tracking-[0.16em] ${style.indexColor}`}
                              >
                                {isOpen ? 'Show less' : 'Read more'}
                              </span>
                            </div>
                          </div>

                          <span
                            aria-hidden="true"
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${style.toggleColor}`}
                          >
                            {isOpen ? (
                              <Minus className="h-4 w-4" />
                            ) : (
                              <Plus className="h-4 w-4" />
                            )}
                          </span>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Smoothly Expandable Original Value Description */}
                  <div
                    id={panelId}
                    role="region"
                    aria-label={`${item.title} description`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 invisible'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`px-8 lg:px-10 pb-8 lg:pb-9 pt-5 border-t ${style.dividerColor}`}
                      >
                        <p
                          className={`text-[15px] leading-[1.75] max-w-xl ${style.bodyColor}`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
