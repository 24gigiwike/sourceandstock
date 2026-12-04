import { MessageCircle } from 'lucide-react';
import {
  getWhatsAppUrl,
  isWhatsAppConfigured,
  type WhatsAppEntryKey,
} from '../config/whatsapp';

interface WhatsAppCTAProps {
  entryKey: WhatsAppEntryKey;
  label: string;
  variant?: 'primary' | 'primary-light' | 'outline' | 'header';
  className?: string;
}

export function WhatsAppCTA({
  entryKey,
  label,
  variant = 'primary',
  className = '',
}: WhatsAppCTAProps) {
  const configured = isWhatsAppConfigured();
  const whatsappUrl = getWhatsAppUrl(entryKey);

  const variantStyles = {
    primary:
      'bg-evergreen text-white hover:bg-deep-green border border-evergreen px-6 py-3 text-sm',
    'primary-light':
      'bg-warm-ivory text-evergreen hover:bg-white border border-warm-ivory px-6 py-3 text-sm',
    outline:
      'bg-transparent text-evergreen border border-evergreen hover:bg-evergreen hover:text-white px-6 py-3 text-sm',
    header:
      'bg-evergreen text-white hover:bg-deep-green border border-evergreen text-xs px-4 py-2.5',
  }[variant];

  const baseClasses = `inline-flex items-center justify-center gap-2.5 font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] ${variantStyles} ${className}`;

  if (configured && whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClasses}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  // Keep established visual design intact with a safe non-navigating action when unconfigured
  return (
    <button
      type="button"
      onClick={(event) => event.preventDefault()}
      className={baseClasses}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
