import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useWhatsAppLink } from '@/src/hooks/useWhatsAppLink';

export function WhatsAppButton() {
  const { t } = useTranslation();
  const { href, division } = useWhatsAppLink();

  const accentBorderClass =
    division === 'healthcare'
      ? 'border-healthcare/45 hover:border-healthcare'
      : division === 'corporate'
        ? 'border-gold/55 hover:border-gold'
        : 'border-white/20 hover:border-white/40';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('whatsapp.ariaLabel')}
      className={`fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border bg-navy text-sm sm:h-11 sm:w-auto sm:px-4 font-semibold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-navy-deep sm:bottom-6 sm:right-6 ${accentBorderClass}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">
        {t('whatsapp.buttonLabel')}
      </span>
    </a>
  );
}
