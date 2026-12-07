import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG, type DivisionTheme } from '@/src/data/site';
import { useSectionStore } from '@/src/store/useSectionStore';

export function resolveDivisionFromPath(pathname: string): DivisionTheme {
  if (pathname.startsWith('/healthcare')) {
    return 'healthcare';
  }
  if (pathname.startsWith('/corporate') || pathname.startsWith('/immigration')) {
    return 'corporate';
  }
  return 'neutral';
}

export function useWhatsAppLink(): { href: string; division: DivisionTheme } {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const lastSection = useSectionStore((state) => state.lastSection);

  return useMemo(() => {
    const routeDivision = resolveDivisionFromPath(pathname);
    const activeDivision: DivisionTheme =
      routeDivision !== 'neutral' ? routeDivision : lastSection;

    const messageKey =
      activeDivision === 'healthcare'
        ? 'whatsapp.messages.healthcare'
        : activeDivision === 'corporate'
          ? 'whatsapp.messages.corporate'
          : 'whatsapp.messages.neutral';

    const message = encodeURIComponent(t(messageKey));
    return {
      href: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`,
      division: activeDivision,
    };
  }, [pathname, lastSection, t]);
}
