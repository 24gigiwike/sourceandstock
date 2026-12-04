import { motion } from 'motion/react';
import { CLIENT_TESTIMONIALS } from '../data/siteContent';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-soft-sage/65 py-20 md:py-28 border-b border-border-grey"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-border-grey">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-warm-gold font-medium">
              Client Perspectives
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-evergreen">
              Trusted by busy households, hosts, and teams.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-charcoal/75">
            Reflections from clients who rely on Source&amp;Stock to keep their homes,
            short-lets, and workplaces supplied with ease.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CLIENT_TESTIMONIALS.map((item, idx) => {
            const initials = item.customerName
              .split(' ')
              .filter((part) => part !== '&')
              .slice(0, 2)
              .map((part) => part[0])
              .join('');

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between bg-warm-ivory border border-border-grey p-7 md:p-8"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted-grey pb-4 border-b border-border-grey">
                    <span>{item.serviceCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>

                  <blockquote className="mt-6 font-serif italic text-xl md:text-[22px] leading-[1.5] text-evergreen">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="mt-8 pt-5 border-t border-border-grey flex items-center gap-3.5">
                  <div
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-border-grey bg-white font-serif text-sm font-semibold tracking-wider text-evergreen"
                  >
                    {initials}
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate">
                      {item.customerName}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-grey">
                      {item.serviceCategory} · {item.location}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
