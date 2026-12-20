import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/siteContent';
import { WhatsAppCTA } from './WhatsAppCTA';

export function HeroSection() {
  return (
    <section id="top" className="relative bg-warm-ivory pt-10 pb-16 md:pt-16 md:pb-24 border-b border-border-grey">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Editorial Kicker */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.2em] text-evergreen font-medium mb-6 md:mb-8"
        >
          <span>Personal Sourcing &amp; Shopping Concierge</span>
          <span aria-hidden="true" className="text-warm-gold">·</span>
          <span>{BRAND_ASSETS.tagline}</span>
        </motion.div>

        {/* Primary Asymmetric Hero Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pr-4"
          >
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.015em] font-medium text-evergreen">
              Whatever you need. Consider it sorted.
            </h1>

            <p className="mt-6 md:mt-8 max-w-xl text-base md:text-[17px] leading-[1.7] text-charcoal/85">
              From everyday groceries to household essentials, business supplies and event
              needs, Source&amp;Stock makes getting what you need easier. We handle the
              sourcing, so you can focus on everything else.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <WhatsAppCTA
                entryKey="general"
                label="Let's Get You Sorted"
                variant="primary"
              />

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide text-evergreen border border-evergreen/35 hover:border-evergreen hover:bg-soft-sage/50 transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                <span>Discover What We Do</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Focal Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <figure className="group">
              <div className="relative w-full overflow-hidden bg-soft-sage/60 border border-border-grey aspect-square">
                <img
                  src={BRAND_ASSETS.heroImage}
                  alt="Source&Stock — Your Market Errands, Our Service! Shop with Ease, We've Got You Covered."
                  width={1254}
                  height={1254}
                  loading="eager"
                  decoding="sync"
                  className="block h-full w-full object-contain"
                />
              </div>
              <figcaption className="mt-2.5 text-xs tracking-wide text-muted-grey">
                {`${BRAND_ASSETS.promise} — Groceries, Household, Airbnb, Corporate & Events.`}
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
