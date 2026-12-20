import type { WhatsAppEntryKey } from './whatsapp';
import usaShoppingCampaignFlyer from '../assets/images/usa-shopping-campaign-flyer.png';

export interface CampaignConfig {
  id: string;
  /** Inclusive start date in YYYY-MM-DD (evaluated in the user's local timezone). */
  startDate: string;
  /** Inclusive end date in YYYY-MM-DD (evaluated in the user's local timezone). */
  endDate: string;
  /** Bundled verbatim flyer asset imported via Vite for resilient same-origin delivery. */
  imageUrl: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  eyebrow: string;
  datesLabel: string;
  modalTitle: string;
  modalSupportingCopy: string;
  sectionHeading: string;
  sectionSupportingCopy: string;
  featureHeading: string;
  featureSupportingCopy: string;
  ctaLabel: string;
  whatsappEntryKey: WhatsAppEntryKey;
  dismissStorageKey: string;
  dismissDurationMs: number;
}

export const USA_SHOPPING_CAMPAIGN: CampaignConfig = {
  id: 'usa-shopping-dec-2026',
  startDate: '2026-12-21',
  endDate: '2027-01-02',
  imageUrl: usaShoppingCampaignFlyer,
  imageAlt:
    'Source&Stock is going to the USA — shopping flyer for beauty supplies, phones and gadgets, and electronics.',
  imageWidth: 1122,
  imageHeight: 1402,
  eyebrow: 'Limited-Time Sourcing Campaign',
  datesLabel: 'Dec 21, 2026 – Jan 2, 2027',
  modalTitle: 'Source&Stock is going to the USA',
  modalSupportingCopy:
    "Shopping from the US? Let Source&Stock help you get what you need. Send us your shopping list and let's get started.",
  sectionHeading: 'The US market, within reach.',
  sectionSupportingCopy:
    'Have something in mind from the US? Let us help you source it.',
  featureHeading: "Shopping in the USA? We've got you covered.",
  featureSupportingCopy:
    "From finding the right products to coordinating your shopping, Source&Stock makes shopping from the USA easier. Tell us what you're looking for, and we'll help you take it from there.",
  ctaLabel: 'ENQUIRE ABOUT USA SHOPPING',
  whatsappEntryKey: 'usaShopping',
  dismissStorageKey: 'source_and_stock_usa_campaign_dismissed_at',
  dismissDurationMs: 24 * 60 * 60 * 1000,
};

/**
 * Formats a Date as YYYY-MM-DD in the user's local timezone.
 */
export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns true if the campaign is active for the user's current local calendar date
 * (inclusive of startDate and endDate).
 */
export function isCampaignActive(
  campaign: CampaignConfig = USA_SHOPPING_CAMPAIGN,
  now: Date = new Date()
): boolean {
  const localToday = getLocalDateString(now);
  return localToday >= campaign.startDate && localToday <= campaign.endDate;
}

/**
 * Checks whether the visitor dismissed the campaign popup within the last 24 hours.
 */
export function isCampaignPopupDismissed(
  campaign: CampaignConfig = USA_SHOPPING_CAMPAIGN,
  nowMs: number = Date.now()
): boolean {
  try {
    const raw = window.localStorage.getItem(campaign.dismissStorageKey);
    if (!raw) return false;
    const dismissedAt = Number(raw);
    if (!Number.isFinite(dismissedAt) || dismissedAt <= 0) return false;
    return nowMs - dismissedAt < campaign.dismissDurationMs;
  } catch {
    return false;
  }
}

/**
 * Persists the dismissal timestamp so the popup stays suppressed for 24 hours.
 */
export function dismissCampaignPopup(
  campaign: CampaignConfig = USA_SHOPPING_CAMPAIGN,
  nowMs: number = Date.now()
): void {
  try {
    window.localStorage.setItem(campaign.dismissStorageKey, String(nowMs));
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

/**
 * Temporary dev-only preview flag (?previewCampaign=1 or ?previewCampaign=true).
 * Always returns false in production builds (import.meta.env.DEV is statically false).
 */
export function isCampaignDevPreviewEnabled(): boolean {
  if (!import.meta.env.DEV) return false;
  try {
    const value = new URLSearchParams(window.location.search).get('previewCampaign');
    return value === '1' || value === 'true';
  } catch {
    return false;
  }
}
