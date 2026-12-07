import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HOME_DATA } from '@/src/data/home';

export function TrustStrip() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">
      {/* Verified Mauritius Credentials Row */}
      <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold tracking-wide text-ink-muted">
              {HOME_DATA.trustStrip.kicker[lang]}
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-healthcare whitespace-nowrap shrink-0"
          >
            <span>{t('footer.contactOffice')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_DATA.trustStrip.credentials.map((item) => (
            <div key={item.label.en} className="space-y-1.5">
              <dt className="text-sm font-medium text-ink-muted">
                {item.label[lang]}
              </dt>
              <dd className="font-serif text-2xl font-semibold text-navy tabular-nums">
                {item.value[lang]}
              </dd>
              <dd className="text-sm leading-relaxed text-ink-muted">
                {item.detail[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
