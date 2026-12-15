import { motion } from 'motion/react';
import { HOW_IT_WORKS_STAGES } from '../data/siteContent';

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-deep-green text-warm-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="max-w-2xl pb-12 border-b border-warm-ivory/15">
          <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
            How It Works
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-medium text-white">
            Four clear steps from your first message to delivery.
          </h2>
          <p className="mt-4 text-base leading-[1.7] text-soft-sage/85">
            Reach out through WhatsApp or any of our social media channels to get started—every
            order moves forward only after availability and costs are confirmed with you.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-warm-ivory/15">
          {HOW_IT_WORKS_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:px-8 first:lg:pl-0 last:lg:pr-0 pb-6 md:pb-0 border-b md:border-b-0 border-warm-ivory/15 last:border-b-0"
            >
              <span className="block font-serif text-5xl md:text-6xl font-normal text-warm-gold tabular-nums leading-none">
                {stage.step}
              </span>

              <h3 className="mt-6 font-serif text-2xl font-medium text-white">
                {stage.title}
              </h3>

              <p className="mt-3 text-sm md:text-[15px] leading-[1.7] text-warm-ivory/90">
                {stage.description}
              </p>

              <p className="mt-4 pt-4 border-t border-warm-ivory/12 text-xs leading-relaxed text-soft-sage/75">
                {stage.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
