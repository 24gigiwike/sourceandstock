import { ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import type { SocialPlatformId, VerifiedSocialChannel } from '../config/contact';

export function SocialBrandIcon({
  id,
  className = 'h-4 w-4 shrink-0',
}: {
  id: SocialPlatformId;
  className?: string;
}) {
  switch (id) {
    case 'instagram':
      return <Instagram className={className} aria-hidden="true" />;
    case 'facebook':
      return <Facebook className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    default:
      return <ArrowUpRight className={className} aria-hidden="true" />;
  }
}

interface SocialLinksProps {
  channels: VerifiedSocialChannel[];
  variant?: 'contact' | 'footer';
}

export function SocialLinks({ channels, variant = 'footer' }: SocialLinksProps) {
  if (channels.length === 0) return null;

  if (variant === 'contact') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {channels.map((channel) => (
          <a
            key={channel.id}
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Source&Stock on ${channel.label} (opens in a new tab)`}
            className="inline-flex items-center gap-2.5 border border-warm-ivory/30 bg-deep-green/45 px-5 py-2.5 text-sm font-medium text-warm-ivory transition-colors duration-200 hover:border-warm-gold hover:bg-deep-green hover:text-warm-gold focus-visible:outline-2 focus-visible:outline-warm-gold min-h-[44px]"
          >
            <SocialBrandIcon id={channel.id} className="h-4 w-4 shrink-0" />
            <span>{channel.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75 shrink-0" aria-hidden="true" />
          </a>
        ))}
      </div>
    );
  }

  return (
    <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-soft-sage/90">
      {channels.map((channel) => (
        <li key={channel.id}>
          <a
            href={channel.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow Source&Stock on ${channel.label} (opens in a new tab)`}
            className="inline-flex items-center gap-2 py-1.5 text-soft-sage/90 transition-colors duration-200 hover:text-warm-gold focus-visible:outline-2 focus-visible:outline-warm-gold rounded-xs"
          >
            <SocialBrandIcon id={channel.id} className="h-4 w-4 text-warm-gold shrink-0" />
            <span>{channel.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
