import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { getAvailableSocialChannels } from '../config/contact';
import { getWhatsAppUrl, isWhatsAppConfigured } from '../config/whatsapp';
import { BRAND_ASSETS, NAVIGATION_ITEMS, SERVICE_CATEGORIES } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import { SocialLinks } from './SocialLinks';
import type { LegalDocumentType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocumentType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl('general');
  const whatsappReady = isWhatsAppConfigured() && whatsappUrl;
  const availableSocials = getAvailableSocialChannels();
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setOpenCategoryId((prev) => (prev === id ? null : id));
  };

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

          {/* Service Categories — Compact Expandable Descriptions */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
              Service Categories
            </h3>
            <ul className="mt-4 divide-y divide-warm-ivory/10 text-sm">
              {SERVICE_CATEGORIES.map((category) => {
                const isOpen = openCategoryId === category.id;
                const panelId = `footer-service-${category.id}`;

                return (
                  <li key={category.id} className="py-1 first:pt-0">
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full py-1.5 flex items-center justify-between gap-2 text-left text-soft-sage/90 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-warm-gold"
                    >
                      <span>{category.name}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-warm-gold/80 transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-label={`${category.name} summary`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-250 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0 invisible'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-2.5 pt-1 text-xs leading-relaxed text-soft-sage/75">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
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

          {/* Multi-Channel Contact & Verified Social Links */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
                Get in Touch
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-soft-sage/85">
                Reach out. Wherever you are. Choose the channel that works best for you.
              </p>

              <ul className="mt-4 space-y-2.5 text-sm text-soft-sage/90">
                <li>
                  {whatsappReady ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-warm-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span>WhatsApp Concierge</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={(event) => event.preventDefault()}
                      className="inline-flex items-center gap-2 text-left hover:text-white transition-colors"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-warm-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span>WhatsApp Concierge</span>
                    </button>
                  )}
                </li>
              </ul>
            </div>

            {availableSocials.length > 0 && (
              <div>
                <h4 className="font-sans text-xs uppercase tracking-[0.18em] text-warm-gold font-medium">
                  Let&apos;s Stay Connected
                </h4>
                <SocialLinks channels={availableSocials} variant="footer" />
              </div>
            )}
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
