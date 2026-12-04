import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND_ASSETS } from '../data/siteContent';

interface CinematicIntroProps {
  onComplete: () => void;
}

type IntroScene = 'scene1' | 'scene2' | 'scene3' | 'scene4' | 'logo';

const SCENE_1_WORDS = 'POV: Life has a lot on its list.'.split(' ');
const SCENE_2_WORDS = 'Things to find. Things to get. Things to sort.'.split(' ');
const SCENE_3_WORDS = 'And not nearly enough time.'.split(' ');
const SCENE_4_PREFIX = ["That's", 'where'];
const SCENE_4_EMPHASIS = ['we', 'come', 'in.'];

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState<IntroScene>(
    prefersReducedMotion ? 'logo' : 'scene1'
  );
  const [exiting, setExiting] = useState(false);

  // Preload official logo asset immediately so the logo reveal renders without delay
  useEffect(() => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = BRAND_ASSETS.logoUrl;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      const fadeTimer = window.setTimeout(() => setExiting(true), 550);
      const doneTimer = window.setTimeout(() => onComplete(), 900);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(doneTimer);
      };
    }

    // Strict 5,000ms total splash budget matching the scene schedule:
    // 0.0-0.8s Scene 1 | 0.8-1.8s Scene 2 | 1.8-2.5s Scene 3 | 2.5-3.2s Scene 4
    // 3.2-3.5s Text fade-out | 3.5-4.3s Logo reveal | 4.3-5.0s Homepage transition
    const timers: number[] = [];

    timers.push(window.setTimeout(() => setScene('scene2'), 680));
    timers.push(window.setTimeout(() => setScene('scene3'), 1680));
    timers.push(window.setTimeout(() => setScene('scene4'), 2380));
    timers.push(window.setTimeout(() => setScene('logo'), 3200));
    timers.push(window.setTimeout(() => setExiting(true), 4300));
    timers.push(window.setTimeout(() => onComplete(), 5000));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [prefersReducedMotion, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: prefersReducedMotion ? 0.35 : 0.65, ease: EASE_EDITORIAL }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-warm-ivory px-6 select-none ${
        exiting ? 'pointer-events-none' : ''
      }`}
      aria-label="Source&Stock brand introduction"
    >
      <div className="w-full max-w-xl mx-auto text-center">
        <AnimatePresence mode="wait">
          {scene === 'scene1' && (
            <motion.div
              key="scene1"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease: EASE_EDITORIAL }}
            >
              <p className="font-serif text-[1.65rem] sm:text-[2.1rem] md:text-[2.35rem] leading-[1.35] font-medium text-deep-green">
                {SCENE_1_WORDS.map((word, idx) => (
                  <motion.span
                    key={`s1-${idx}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.14,
                      delay: 0.02 + idx * 0.055,
                      ease: EASE_EDITORIAL,
                    }}
                    className="inline-block mr-[0.26em] last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
            </motion.div>
          )}

          {scene === 'scene2' && (
            <motion.div
              key="scene2"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease: EASE_EDITORIAL }}
            >
              <p className="font-serif text-[1.6rem] sm:text-[2.05rem] md:text-[2.3rem] leading-[1.38] font-normal text-evergreen">
                {SCENE_2_WORDS.map((word, idx) => (
                  <motion.span
                    key={`s2-${idx}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.14,
                      delay: 0.02 + idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="inline-block mr-[0.26em] last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
            </motion.div>
          )}

          {scene === 'scene3' && (
            <motion.div
              key="scene3"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease: EASE_EDITORIAL }}
            >
              <p className="font-serif text-[1.65rem] sm:text-[2.1rem] md:text-[2.35rem] leading-[1.35] font-normal text-deep-green">
                {SCENE_3_WORDS.map((word, idx) => (
                  <motion.span
                    key={`s3-${idx}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.14,
                      delay: 0.02 + idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="inline-block mr-[0.26em] last:mr-0"
                  >
                    {word}
                  </motion.span>
                ))}
              </p>
            </motion.div>
          )}

          {scene === 'scene4' && (
            <motion.div
              key="scene4"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            >
              <p className="font-serif text-[1.7rem] sm:text-[2.15rem] md:text-[2.45rem] leading-[1.35] font-medium text-deep-green">
                {SCENE_4_PREFIX.map((word, idx) => (
                  <motion.span
                    key={`s4-pre-${idx}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.14,
                      delay: 0.02 + idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
                <span className="inline-block border-b border-warm-gold pb-0.5">
                  {SCENE_4_EMPHASIS.map((word, idx) => (
                    <motion.span
                      key={`s4-emp-${idx}`}
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.14,
                        delay: 0.14 + idx * 0.06,
                        ease: EASE_EDITORIAL,
                      }}
                      className="inline-block italic font-semibold text-evergreen mr-[0.26em] last:mr-0"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </p>
            </motion.div>
          )}

          {scene === 'logo' && (
            <motion.div
              key="logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="flex items-center justify-center min-h-[120px]"
            >
              <img
                src={BRAND_ASSETS.logoUrl}
                alt="Source&Stock"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="sync"
                className="h-16 sm:h-20 md:h-24 w-auto object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
