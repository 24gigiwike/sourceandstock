import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { USA_SHOPPING_CAMPAIGN, isCampaignActive } from '../config/campaign';
import { getAvailableSocialChannels } from '../config/contact';
import { SocialLinks } from './SocialLinks';
import { WhatsAppCTA } from './WhatsAppCTA';

export function USACampaignSection() {
  const campaign = USA_SHOPPING_CAMPAIGN;
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [campaign.imageUrl]);

  if (!isCampaignActive(campaign)) {
    return null;
  }

  const socialChannels = getAvailableSocialChannels();

  return (
    <section
      id="usa-shopping-campaign"
      aria-labelledby="usa-campaign-heading"
      className="relative bg-deep-green text-warm-ivory py-20 md:py-28 border-t border-warm-gold/35 border-b border-warm-ivory/10 overflow-x-clip"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Campaign Messaging */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-2 lg:order-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-warm-gold/80" aria-hidden="true" />
              <p className="text-xs uppercase tracking-[0.22em] text-warm-gold font-medium">
                {campaign.eyebrow}
              </p>
            </div>

            <p className="mt-3 font-serif text-lg sm:text-xl tracking-wide text-soft-sage/90">
              {campaign.datesLabel}
            </p>

            <h2
              id="usa-campaign-heading"
              className="mt-4 font-serif text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.08] font-medium text-white"
            >
              {campaign.sectionHeading}
            </h2>

            <p className="mt-5 max-w-lg mx-auto lg:mx-0 text-base md:text-lg leading-[1.7] text-soft-sage/90">
              {campaign.sectionSupportingCopy}
            </p>

            <div className="mt-8 flex flex-col items-center lg:items-start gap-5">
              <WhatsAppCTA
                entryKey={campaign.whatsappEntryKey}
                label={campaign.ctaLabel}
                variant="primary-light"
                className="w-full sm:w-auto text-xs sm:text-sm tracking-[0.1em]"
              />

              {socialChannels.length > 0 && (
                <div className="pt-4 border-t border-warm-ivory/15 w-full max-w-md flex flex-col items-center lg:items-start gap-2.5">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-soft-sage/75">
                    Also available on
                  </span>
                  <div className="w-full flex flex-wrap items-center justify-center lg:justify-start gap-2.5 [&>div]:lg:justify-start">
                    <SocialLinks channels={socialChannels} variant="contact" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Prominent Uncropped Original Flyer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[440px] lg:max-w-[480px] border border-warm-gold/55 bg-warm-ivory p-2.5 sm:p-3.5 shadow-2xl">
              {!imageFailed ? (
                <img
                  src={campaign.imageUrl}
                  alt={campaign.imageAlt}
                  width={campaign.imageWidth}
                  height={campaign.imageHeight}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                  className="block w-full h-auto object-contain"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-soft-sage/45 p-8 text-center">
                  <p className="font-serif text-2xl font-medium text-evergreen">
                    {campaign.modalTitle}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-warm-gold">
                    {campaign.datesLabel}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
