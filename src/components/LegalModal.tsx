import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export type LegalDocumentType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  documentType: LegalDocumentType;
  onClose: () => void;
}

export function LegalModal({ documentType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!documentType) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [documentType, onClose]);

  const isPrivacy = documentType === 'privacy';

  return (
    <AnimatePresence>
      {documentType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-green/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl bg-warm-ivory border border-border-grey p-6 md:p-8 shadow-xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-grey pb-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-grey">
                  Source&amp;Stock
                </p>
                <h3
                  id="legal-modal-title"
                  className="mt-1 font-serif text-2xl md:text-3xl font-medium text-evergreen"
                >
                  {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close document"
                className="inline-flex h-10 w-10 items-center justify-center border border-border-grey text-charcoal hover:border-evergreen transition-colors shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/90">
              {isPrivacy ? (
                <>
                  <p>
                    Source&amp;Stock respects your privacy. This website introduces our
                    sourcing and shopping concierge service without requiring user
                    registrations, account logins, or stored payment credentials.
                  </p>
                  <p>
                    Information you choose to share directly when reaching out through
                    WhatsApp or our social media channels—such as shopping lists, item
                    preferences, and delivery instructions—is used exclusively to verify
                    availability, confirm costs, and coordinate your delivery.
                  </p>
                  <p>
                    We do not sell, rent, or distribute client contact details or order
                    preferences to third parties outside of fulfilling your agreed sourcing
                    request.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Source&amp;Stock provides personal sourcing and shopping concierge
                    support across Groceries, Household, Airbnb, Corporate, and Events.
                  </p>
                  <p>
                    Shopping inquiries are handled directly through conversation on WhatsApp
                    or our available social media channels. Product availability, applicable
                    shopping costs, and delivery charges are confirmed clearly with you
                    before any purchase or dispatch is finalized.
                  </p>
                  <p>
                    Our service levels—Easy, Extra, and Everything—describe flexible ways
                    to engage Source&amp;Stock based on how much sourcing support you want,
                    without subscriptions or recurring commitments.
                  </p>
                </>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-border-grey flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-sm font-medium bg-evergreen text-white hover:bg-deep-green transition-colors min-h-[44px]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
