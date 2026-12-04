import { motion } from 'motion/react';
import { BRAND_STORY } from '../data/siteContent';

export function BrandStorySection() {
  return (
    <section id="story" className="bg-white py-20 md:py-28 border-b border-border-grey">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Problem Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
              {BRAND_STORY.eyebrow}
            </p>

            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-medium text-evergreen">
              {BRAND_STORY.headline}
            </h2>

            <div className="mt-8 space-y-5 max-w-2xl text-base md:text-[17px] leading-[1.75] text-charcoal/85">
              {BRAND_STORY.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-evergreen first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:mt-1'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Structured Concierge Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-warm-ivory border border-border-grey p-7 md:p-9"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted-grey pb-4 border-b border-border-grey">
              What Handing It Over Feels Like
            </p>

            <dl className="divide-y divide-border-grey">
              {BRAND_STORY.highlights.map((item) => (
                <div key={item.number} className="py-5 first:pt-6 last:pb-1">
                  <dt className="flex items-baseline gap-3">
                    <span className="font-serif text-lg text-warm-gold tabular-nums">
                      {item.number}
                    </span>
                    <span className="font-serif text-xl font-medium text-evergreen">
                      {item.title}
                    </span>
                  </dt>
                  <dd className="mt-2 pl-7 text-sm leading-relaxed text-charcoal/80">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
