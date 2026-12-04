import { motion } from 'motion/react';
import { TRUST_PRINCIPLES } from '../data/siteContent';
import { MobileTrustJourney } from './MobileTrustJourney';

export function TrustSection() {
  return (
    <section
      id="trust"
      className="bg-deep-green md:bg-white py-14 md:py-28 border-b border-border-grey overflow-x-clip"
    >
      {/* Mobile-only (<768px) Connected Horizontal Journey */}
      <MobileTrustJourney />

      {/* Tablet & Desktop (>=768px) — Preserved Unchanged */}
      <div className="hidden md:block mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-border-grey">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
              Service Standards
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-medium text-evergreen">
              Good service begins with trust.
            </h2>
          </div>

          <div className="lg:col-span-7 flex items-end">
            <p className="max-w-2xl text-base md:text-[17px] leading-[1.7] text-charcoal/85">
              Handing your shopping list to someone else requires confidence. Our approach is
              built on straightforward human communication, upfront confirmation, and careful
              attention from the first message to final delivery coordination.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {TRUST_PRINCIPLES.map((principle, idx) => (
            <motion.div
              key={principle.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-border-grey pt-6"
            >
              <span className="font-serif text-sm text-warm-gold tabular-nums tracking-wider">
                {principle.index}
              </span>
              <h3 className="mt-2 font-serif text-2xl font-medium text-evergreen">
                {principle.title}
              </h3>
              <p className="mt-3 text-sm md:text-[15px] leading-[1.7] text-charcoal/80">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
