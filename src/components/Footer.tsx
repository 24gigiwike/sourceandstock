import { getWhatsAppUrl, isWhatsAppConfigured } from '../config/whatsapp';
import { BRAND_ASSETS, NAVIGATION_ITEMS, SERVICE_CATEGORIES } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import type { LegalDocumentType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocumentType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl('general');
  const whatsappReady = isWhatsAppConfigured() && whatsappUrl;

  return (
    <footer className="bg-deep-green text-soft-sage border-t border-warm-ivory/10">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-warm-ivory/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="footer" />
            <p className="text-sm leading-[1.7] text-soft-sage/85 max-w-sm">
              {BRAND_ASSETS.brandName} is a personal sourcing and shopping concierge helping
              individuals, households, hosts, businesses, and event organizers get what they
              need without handling the shopping themselves.
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-warm-gold">
              {BRAND_ASSETS.promise}
            </p>
          </div>

          {/* Service Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
              Service Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#how-it-works"
                    className="text-soft-sage/85 hover:text-white transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-soft-sage/85 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#testimonials"
                  className="text-soft-sage/85 hover:text-white transition-colors"
                >
                  Client Voices
                </a>
              </li>
            </ul>
          </div>

          {/* Concierge & Social Links */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
                Concierge Desk
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-soft-sage/85">
                <li>
                  {whatsappReady ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      WhatsApp Concierge
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(event) => event.preventDefault()}
                      className="text-left hover:text-white transition-colors"
                    >
                      WhatsApp Concierge
                    </button>
                  )}
                </li>
                <li className="text-xs text-soft-sage/75 leading-relaxed">
                  Personal Sourcing &amp; Coordinated Delivery
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
                Social
              </h4>
              <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-soft-sage/85">
                <li>
                  <button
                    type="button"
                    onClick={(event) => event.preventDefault()}
                    className="hover:text-white transition-colors py-1"
                  >
                    Instagram
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(event) => event.preventDefault()}
                    className="hover:text-white transition-colors py-1"
                  >
                    LinkedIn
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={(event) => event.preventDefault()}
                    className="hover:text-white transition-colors py-1"
                  >
                    X
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-soft-sage/75">
          <p>&copy; {currentYear} Source&amp;Stock. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors underline underline-offset-4 py-1"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors underline underline-offset-4 py-1"
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
