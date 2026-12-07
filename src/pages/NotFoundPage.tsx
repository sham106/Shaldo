import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <SeoHead
        title={t('routes.notFound.title')}
        description={t('routes.notFound.description')}
      />
      <section className="mx-auto flex max-w-[1240px] flex-col items-start px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <p className="text-sm font-semibold tracking-wide text-gold-text tabular-nums">
          {t('routes.notFound.code')}
        </p>
        <h1 className="mt-3 max-w-xl font-serif text-4xl font-semibold text-navy sm:text-5xl">
          {t('routes.notFound.heading')}
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
          {t('routes.notFound.body')}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            {t('common.returnHome')}
          </Link>
          <Link
            to="/healthcare"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-hairline bg-surface px-5 py-2.5 text-sm font-semibold text-healthcare transition-colors hover:bg-healthcare-tint"
          >
            {t('nav.healthcare')}
          </Link>
          <Link
            to="/corporate"
            className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-hairline bg-surface px-5 py-2.5 text-sm font-semibold text-gold-text transition-colors hover:bg-gold-tint"
          >
            {t('nav.corporate')}
          </Link>
        </div>
      </section>
    </>
  );
}
