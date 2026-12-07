import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import {
  HEALTHCARE_OVERVIEW,
  HEALTHCARE_QUALITY,
  HEALTHCARE_VALUES,
} from '@/src/data/healthcare';
import { CORPORATE_INTRO } from '@/src/data/corporate';
import { SITE_CONFIG } from '@/src/data/site';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <>
      <SeoHead
        title={t('routes.about.title')}
        description={t('routes.about.description')}
      />

      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-wide text-navy tabular-nums">
              {t('routes.about.kicker')}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-navy">
              {t('routes.about.heading')}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {HEALTHCARE_OVERVIEW.about[lang]}
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg">
              {CORPORATE_INTRO.summary[lang]}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-hairline bg-surface p-6">
            <p className="text-sm font-semibold tracking-wide text-healthcare">
              {lang === 'fr' ? 'Mission' : 'Mission'}
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold leading-snug text-navy">
              {HEALTHCARE_OVERVIEW.mission[lang]}
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-surface p-6">
            <p className="text-sm font-semibold tracking-wide text-healthcare">
              Vision
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold leading-snug text-navy">
              {HEALTHCARE_OVERVIEW.vision[lang]}
            </p>
          </div>
        </div>

        <h2 className="mt-14 font-serif text-3xl font-semibold text-navy sm:text-4xl">
          {lang === 'fr' ? 'Nos valeurs fondamentales' : 'Our Core Values'}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HEALTHCARE_VALUES.map((value) => (
            <article
              key={value.id}
              className="rounded-xl border border-hairline bg-surface p-6"
            >
              <h3 className="font-serif text-2xl font-semibold text-navy">
                {value.title[lang]}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                {value.body[lang]}
              </p>
            </article>
          ))}
        </div>
      </section>

      <ArcDivider accent="healthcare" />

      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {HEALTHCARE_QUALITY.heading[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              {HEALTHCARE_QUALITY.manufacturers[lang]}
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {HEALTHCARE_QUALITY.operations[lang]}
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              <span>{t('common.contactUs')}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-hairline bg-surface p-6 lg:col-span-5">
            <dl className="space-y-4 text-base">
              <div>
                <dt className="text-sm text-ink-muted">
                  {lang === 'fr' ? 'Raison sociale' : 'Legal Name'}
                </dt>
                <dd className="font-semibold text-navy">{SITE_CONFIG.companyName}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">BRN</dt>
                <dd className="font-semibold text-navy tabular-nums">
                  {SITE_CONFIG.brn}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ink-muted">E-mail</dt>
                <dd className="font-semibold text-navy">
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
                    {SITE_CONFIG.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
