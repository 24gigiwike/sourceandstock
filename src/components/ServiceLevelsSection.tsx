import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICE_LEVELS, SERVICE_LEVELS_INTRO } from '../data/siteContent';
import { WhatsAppCTA } from './WhatsAppCTA';

export function ServiceLevelsSection() {
  const [openLevels, setOpenLevels] = useState<Record<string, boolean>>({});

  const toggleLevel = (id: string) => {
    setOpenLevels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="service-levels"
      className="bg-warm-ivory py-20 md:py-28 border-b border-border-grey"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl pb-12 border-b border-border-grey">
          <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
            {SERVICE_LEVELS_INTRO.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-medium text-evergreen">
            {SERVICE_LEVELS_INTRO.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-charcoal/85">
            {SERVICE_LEVELS_INTRO.supportingCopy}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {SERVICE_LEVELS.map((level, idx) => {
            const isOpen = Boolean(openLevels[level.id]);
            const panelId = `service-level-details-${level.id}`;

            return (
              <motion.article
                key={level.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between bg-white border border-border-grey p-7 md:p-9"
              >
                <div>
                  <div className="pb-4 border-b border-border-grey">
                    <span className="font-serif text-base text-warm-gold tabular-nums tracking-wider">
                      {level.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-4xl font-medium tracking-tight text-evergreen">
                    {level.name}
                  </h3>

                  {/* Prominent Order-Value Threshold (always visible) */}
                  <div className="mt-4 pb-5 border-b border-border-grey">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-grey">
                      Order value
                    </p>
                    <p className="mt-1 font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-tight text-deep-green tabular-nums">
                      {level.orderThreshold}
                    </p>
                  </div>

                  <p className="mt-5 font-serif italic text-xl leading-[1.4] text-deep-green">
                    {level.lead}
                  </p>

                  {/* Progressive Disclosure for Additional Supporting Description */}
                  <div className="mt-3">
                    <div
                      id={panelId}
                      role="region"
                      aria-label={`${level.name} details`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0 invisible'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-2 text-sm md:text-[15px] leading-[1.75] text-charcoal/85">
                          {level.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleLevel(level.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-evergreen border-b border-warm-gold/70 pb-0.5 hover:text-deep-green hover:border-evergreen transition-colors min-h-[40px] focus-visible:outline-2 focus-visible:outline-warm-gold"
                    >
                      <span>{isOpen ? 'Show less' : 'View details'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                <div className="mt-7 pt-6 border-t border-border-grey">
                  <WhatsAppCTA
                    entryKey={level.whatsappKey}
                    label={level.ctaLabel}
                    variant="outline"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-xs tracking-wide text-muted-grey">
          {SERVICE_LEVELS_INTRO.thresholdNote}
        </p>
      </div>
    </section>
  );
}
