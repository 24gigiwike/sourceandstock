import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { getAvailableSocialChannels } from '../config/contact';
import { WhatsAppCTA } from './WhatsAppCTA';

export function FinalConversionSection() {
  const socialChannels = getAvailableSocialChannels();

  return (
    <section id="contact" className="bg-evergreen text-warm-ivory py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-warm-gold font-medium">
            Source. Stock. Sorted.
          </p>

          <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.5vw,3.9rem)] leading-[1.08] font-medium text-white mx-auto max-w-3xl">
            We&apos;re just a message away.
          </h2>

          <p className="mt-5 text-base md:text-lg leading-[1.7] text-soft-sage/90 max-w-2xl mx-auto">
            Whether you prefer WhatsApp or connecting through social media, we&apos;re easy
            to reach. Choose the channel that works best for you and let&apos;s get things
            sorted.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <WhatsAppCTA
              entryKey="general"
              label="Let's Get Talking"
              variant="primary-light"
            />

            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide text-warm-ivory border border-warm-ivory/35 hover:border-warm-ivory hover:bg-deep-green/60 transition-colors min-h-[44px] whitespace-nowrap shrink-0"
            >
              <span>See How It Works</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {socialChannels.length > 0 && (
            <div className="mt-10 pt-8 border-t border-warm-ivory/15 flex flex-wrap items-center justify-center gap-6 text-sm text-soft-sage">
              <span className="text-xs uppercase tracking-[0.18em] text-warm-gold">
                Also reachable on
              </span>
              {socialChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-warm-ivory hover:text-warm-gold transition-colors underline underline-offset-4"
                >
                  <span>{channel.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
