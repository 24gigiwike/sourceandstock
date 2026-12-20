import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { INTRO_FLYER } from '../data/siteContent';

export function CampaignFlyersSection() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [INTRO_FLYER.imageUrl]);

  return (
    <section
      aria-label="Your Market Errands, Our Service!"
      className="bg-warm-ivory py-16 sm:py-20 md:py-28 border-b border-border-grey"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex flex-col items-center"
        >
          {/* Subtle Warm Gold Hairline Accent */}
          <span
            aria-hidden="true"
            className="mb-8 h-px w-12 bg-warm-gold/75"
          />

          {/* Centered Standalone Original Flyer */}
          <div className="w-full max-w-[440px] md:max-w-[560px] lg:max-w-[620px] border border-evergreen/15 bg-white p-2.5 sm:p-3.5">
            {!failed ? (
              <img
                src={INTRO_FLYER.imageUrl}
                alt={INTRO_FLYER.alt}
                referrerPolicy={INTRO_FLYER.imageUrl.startsWith('http') ? 'no-referrer' : undefined}
                loading="eager"
                decoding="async"
                onError={() => setFailed(true)}
                className="block w-full h-auto object-contain"
              />
            ) : (
              <div className="flex aspect-square w-full items-center justify-center bg-soft-sage/40 p-8 text-center">
                <p className="font-serif text-2xl text-evergreen">
                  {INTRO_FLYER.alt}
                </p>
              </div>
            )}
          </div>

          <span
            aria-hidden="true"
            className="mt-8 h-px w-12 bg-warm-gold/75"
          />
        </motion.div>
      </div>
    </section>
  );
}
