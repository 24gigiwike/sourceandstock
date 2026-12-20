import { USA_SHOPPING_CAMPAIGN } from '../config/campaign';
import { WhatsAppCTA } from './WhatsAppCTA';

export function CampaignFlyersSection() {
  const campaign = USA_SHOPPING_CAMPAIGN;

  return (
    <section
      id="usa-campaign"
      aria-labelledby="usa-feature-heading"
      className="bg-warm-ivory py-16 sm:py-20 md:py-28 border-b border-border-grey"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Approved Editorial Copy */}
          <div className="lg:col-span-5">
            <h2
              id="usa-feature-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-medium text-evergreen"
            >
              {campaign.featureHeading}
            </h2>

            <p className="mt-5 text-base md:text-[17px] leading-[1.7] text-charcoal/85 max-w-lg">
              {campaign.featureSupportingCopy}
            </p>
          </div>

          {/* Direct Uncropped Official USA Flyer + Primary CTA Beneath */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="w-full max-w-[460px] md:max-w-[520px] border border-evergreen/15 bg-white p-2.5 sm:p-3.5 shadow-sm">
              <div className="w-full aspect-[1122/1402] bg-warm-ivory">
                <img
                  src={campaign.imageUrl}
                  alt={campaign.imageAlt}
                  width={campaign.imageWidth}
                  height={campaign.imageHeight}
                  loading="eager"
                  decoding="sync"
                  className="block w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="mt-7 w-full max-w-[460px] md:max-w-[520px]">
              <WhatsAppCTA
                entryKey={campaign.whatsappEntryKey}
                label={campaign.ctaLabel}
                variant="primary"
                className="w-full text-xs sm:text-sm tracking-[0.1em]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
