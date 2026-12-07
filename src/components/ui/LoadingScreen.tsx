import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '@/src/data/site';

export function LoadingScreen() {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full flex-col items-center justify-center bg-canvas px-6 py-16"
    >
      <div className="p-6">
        <img
          src={SITE_CONFIG.logos.navy}
          alt={t('common.brandAlt')}
          width={96}
          height={96}
          className="h-24 w-24 object-contain"
        />
      </div>
      <p className="mt-2 text-sm font-medium tracking-wide text-ink-muted">
        {t('common.loading')}
      </p>
    </div>
  );
}
