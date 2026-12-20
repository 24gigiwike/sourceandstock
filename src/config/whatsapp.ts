/**
 * Central WhatsApp Integration Configuration for Source&Stock.
 *
 * Enter the official WhatsApp Business phone number in international E.164 format
 * without '+' or spaces (for example: "447700900123" or "2348000000000")
 * to activate direct click-to-chat links across all website CTAs.
 */

export type WhatsAppEntryKey =
  | 'general'
  | 'groceries'
  | 'household'
  | 'airbnb'
  | 'corporate'
  | 'events'
  | 'easy'
  | 'extra'
  | 'everything'
  | 'usaShopping';

export interface WhatsAppConfig {
  businessPhoneNumber: string | null;
}

export const WHATSAPP_CONFIG: WhatsAppConfig = {
  businessPhoneNumber: null,
};

export const WHATSAPP_MESSAGES: Record<WhatsAppEntryKey, { title: string; message: string }> = {
  general: {
    title: 'General Sourcing Inquiry',
    message:
      'Hello Source&Stock! I just visited your website and would love to learn more about your shopping and sourcing services.',
  },
  groceries: {
    title: 'Groceries Sourcing',
    message:
      "Hello Source&Stock! I'm interested in your grocery sourcing service. I'd love to discuss my shopping needs.",
  },
  household: {
    title: 'Household Sourcing',
    message:
      "Hello Source&Stock! I'd like some assistance with household shopping and sourcing.",
  },
  airbnb: {
    title: 'Airbnb Hosting Support',
    message:
      "Hello Source&Stock! I'd like to discuss sourcing and shopping support for my Airbnb.",
  },
  corporate: {
    title: 'Corporate Procurement',
    message:
      "Hello Source&Stock! I'm interested in your corporate sourcing services.",
  },
  events: {
    title: 'Events Preparation',
    message:
      "Hello Source&Stock! I'd like to discuss shopping and sourcing for an upcoming event.",
  },
  easy: {
    title: 'Source&Stock Easy',
    message:
      "Hello Source&Stock! I'm interested in your Easy service level—I know what I need and would like help getting it.",
  },
  extra: {
    title: 'Source&Stock Extra',
    message:
      "Hello Source&Stock! I'm interested in your Extra service level and would like some help bringing everything together.",
  },
  everything: {
    title: 'Source&Stock Everything',
    message:
      "Hello Source&Stock! I'm interested in your Everything service level—I'd love to hand over my list and have you handle the sourcing.",
  },
  usaShopping: {
    title: 'USA Shopping Campaign',
    message:
      "Hello Source&Stock! I'd like to enquire about your USA Shopping campaign (Dec 21, 2026 – Jan 2, 2027). I have items I'd like help sourcing from the US.",
  },
};

export function getSanitizedPhoneNumber(): string | null {
  const raw = WHATSAPP_CONFIG.businessPhoneNumber;
  if (!raw) return null;
  const digitsOnly = raw.replace(/\D/g, '');
  if (digitsOnly.length < 8 || digitsOnly.length > 15) return null;
  return digitsOnly;
}

export function isWhatsAppConfigured(): boolean {
  return getSanitizedPhoneNumber() !== null;
}

export function getWhatsAppUrl(entryKey: WhatsAppEntryKey): string | null {
  const phone = getSanitizedPhoneNumber();
  if (!phone) return null;
  const text = WHATSAPP_MESSAGES[entryKey].message;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function getWhatsAppContext(entryKey: WhatsAppEntryKey) {
  return WHATSAPP_MESSAGES[entryKey];
}
