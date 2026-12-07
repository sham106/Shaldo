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
          width={128}
          height={128}
          className="h-32 w-32 object-contain"
        />
      </div>
      <p className="mt-2 text-sm font-medium tracking-wide text-ink-muted">
        {t('common.loading')}
      </p>
    </div>
  );
}
