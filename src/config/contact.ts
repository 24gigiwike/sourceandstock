/**
 * Central Contact & Social Media Configuration for Source&Stock.
 *
 * Add verified official platform URLs (starting with "https://") below as each
 * channel becomes available. Unverified or null channels are automatically
 * omitted from the public interface.
 */

export type SocialPlatformId =
  | 'instagram'
  | 'facebook'
  | 'linkedin'
  | 'x'
  | 'tiktok';

export interface SocialChannelConfig {
  id: SocialPlatformId;
  label: string;
  url: string | null;
}

export const SOCIAL_CHANNELS: SocialChannelConfig[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/sourcenstock?dmpr=MW4xZnp1cDVhbDRsMg%3D%3D&utm_source=qr',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/share/1HZBJ2ijyc/?mibextid=wwXIfr',
  },
  { id: 'linkedin', label: 'LinkedIn', url: null },
  { id: 'x', label: 'X', url: null },
  { id: 'tiktok', label: 'TikTok', url: null },
];

export interface VerifiedSocialChannel {
  id: SocialPlatformId;
  label: string;
  url: string;
}

/**
 * Returns only channels that have a valid verified external URL configured.
 */
export function getAvailableSocialChannels(): VerifiedSocialChannel[] {
  return SOCIAL_CHANNELS.filter((channel): channel is VerifiedSocialChannel => {
    if (!channel.url) return false;
    const trimmed = channel.url.trim();
    return /^https?:\/\/.+/i.test(trimmed);
  });
}
