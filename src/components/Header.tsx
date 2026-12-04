import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAVIGATION_ITEMS } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import { WhatsAppCTA } from './WhatsAppCTA';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-warm-ivory/95 backdrop-blur-sm border-b border-border-grey">
      <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-element brand mark */}
        <BrandLogo variant="header" />

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-charcoal/85"
        >
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-underline py-1 hover:text-evergreen transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden md:block">
            <WhatsAppCTA
              entryKey="general"
              label="Let's Get You Sorted"
              variant="header"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center border border-border-grey text-evergreen hover:border-evergreen transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-border-grey bg-warm-ivory px-6 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border-grey">
              {NAVIGATION_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 text-base font-medium text-charcoal hover:text-evergreen transition-colors min-h-[44px] flex items-center"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-border-grey">
              <WhatsAppCTA
                entryKey="general"
                label="Let's Get You Sorted"
                variant="primary"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
