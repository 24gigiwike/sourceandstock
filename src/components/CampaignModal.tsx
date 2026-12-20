import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  USA_SHOPPING_CAMPAIGN,
  dismissCampaignPopup,
  isCampaignActive,
  isCampaignPopupDismissed,
} from '../config/campaign';
import { getAvailableSocialChannels } from '../config/contact';
import { SocialLinks } from './SocialLinks';
import { WhatsAppCTA } from './WhatsAppCTA';

interface CampaignModalProps {
  /** Only become eligible after the splash screen completes and the homepage is visible. */
  enabled: boolean;
}

const POPUP_DELAY_MS = 1000;
const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CampaignModal({ enabled }: CampaignModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const hasTriggeredRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const campaign = USA_SHOPPING_CAMPAIGN;
  const socialChannels = getAvailableSocialChannels();

  const handleClose = useCallback(() => {
    dismissCampaignPopup(campaign);
    setIsOpen(false);
  }, [campaign]);

  // Preload flyer while eligible so it appears crisply when the modal opens
  useEffect(() => {
    if (!isCampaignActive(campaign) || isCampaignPopupDismissed(campaign)) {
      return;
    }
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = campaign.imageUrl;
  }, [campaign]);

  // Reveal modal ~1 second after splash screen finishes on the first eligible visit
  useEffect(() => {
    if (!enabled || hasTriggeredRef.current) return;
    if (!isCampaignActive(campaign) || isCampaignPopupDismissed(campaign)) return;

    hasTriggeredRef.current = true;
    const timer = window.setTimeout(() => {
      // Re-check local date and dismissal state right before opening
      if (isCampaignActive(campaign) && !isCampaignPopupDismissed(campaign)) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        setIsOpen(true);
      }
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [enabled, campaign]);

  // Lock background scroll, manage focus trap, and support Escape dismissal
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Move focus to the clearly visible close button on open
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, handleClose]);

  if (!isCampaignActive(campaign) && !isOpen) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-green/70 backdrop-blur-xs p-0 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="usa-campaign-modal-title"
          aria-describedby="usa-campaign-modal-description"
          onClick={handleClose}
        >
          <motion.div
            ref={dialogRef}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 6 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EASE_EDITORIAL }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex flex-col w-full h-[100dvh] sm:h-auto sm:max-h-[92vh] sm:max-w-[540px] bg-warm-ivory border-0 sm:border sm:border-warm-gold/45 shadow-2xl overflow-hidden"
          >
            {/* Top Editorial Accent Bar with Persistent Close Button */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-deep-green text-warm-ivory border-b border-warm-gold/40 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-warm-gold font-medium truncate">
                  {campaign.eyebrow}
                </p>
                <h2
                  id="usa-campaign-modal-title"
                  className="font-serif text-lg sm:text-xl leading-tight font-medium text-white truncate"
                >
                  {campaign.datesLabel}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                aria-label="Close USA shopping campaign announcement"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-warm-ivory/35 text-warm-ivory hover:bg-warm-ivory hover:text-deep-green transition-colors focus-visible:outline-2 focus-visible:outline-warm-gold"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body: Uncropped Flyer + Supporting Message + CTA */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6 sm:py-6">
              <div className="mx-auto w-full max-w-[420px] bg-white border border-evergreen/15 p-2">
                {!imageFailed ? (
                  <img
                    src={campaign.imageUrl}
                    alt={campaign.imageAlt}
                    width={campaign.imageWidth}
                    height={campaign.imageHeight}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="block w-full h-auto max-h-[56vh] object-contain mx-auto"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-soft-sage/45 p-6 text-center">
                    <p className="font-serif text-2xl font-medium text-evergreen">
                      {campaign.modalTitle}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.18em] text-warm-gold">
                      {campaign.datesLabel}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 text-center">
                <p
                  id="usa-campaign-modal-description"
                  className="text-sm sm:text-[15px] leading-[1.65] text-charcoal/90 max-w-md mx-auto"
                >
                  {campaign.modalSupportingCopy}
                </p>

                <div className="mt-5">
                  <WhatsAppCTA
                    entryKey={campaign.whatsappEntryKey}
                    label={campaign.ctaLabel}
                    variant="primary"
                    className="w-full sm:w-auto text-xs sm:text-sm tracking-[0.1em]"
                  />
                </div>

                {socialChannels.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border-grey flex flex-col items-center gap-2">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-muted-grey">
                      Or reach us on
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-2.5 [&_a]:bg-transparent [&_a]:border-evergreen/25 [&_a]:text-evergreen [&_a]:hover:border-evergreen [&_a]:hover:bg-soft-sage/60 [&_a]:hover:text-deep-green">
                      <SocialLinks channels={socialChannels} variant="contact" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
