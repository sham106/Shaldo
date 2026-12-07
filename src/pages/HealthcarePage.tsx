import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { HealthcareSubNav } from '@/src/components/healthcare/HealthcareSubNav';
import { CertificationStrip } from '@/src/components/healthcare/CertificationStrip';
import { ColdChainStory } from '@/src/components/healthcare/ColdChainStory';
import { RfqDrawer } from '@/src/components/healthcare/RfqDrawer';
import {
  HEALTHCARE_OVERVIEW,
  HEALTHCARE_SERVICES,
} from '@/src/data/services';
import { PRODUCT_CATEGORIES } from '@/src/data/products';

export default function HealthcarePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  const categoryCards = PRODUCT_CATEGORIES.filter((cat) => cat.id !== 'All');

  return (
    <>
      <SeoHead
        title={t('routes.healthcare.title')}
        description={t('routes.healthcare.description')}
      />

      <HealthcareSubNav />

      {/* Healthcare Division Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#084548] via-[#0B5E62] to-[#0D7377] text-white">
        <ArcDivider
          variant="hero"
          className="absolute -right-24 -top-24 h-[520px] w-[520px]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#B4E4E6]">
              Shaldo Healthcare · {HEALTHCARE_OVERVIEW.tagline}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-white">
              {t('routes.healthcare.heading')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {lang === 'fr'
                ? 'Fondée à Maurice, Shaldo Ltd est un fournisseur et distributeur de confiance de produits médicaux et de santé. Nous relions innovation et accessibilité pour garantir un accès fiable à des solutions de soins de qualité.'
                : 'Founded in Mauritius, Shaldo Ltd is a trusted supplier and distributor of medical and healthcare products. We bridge the gap between innovation and accessibility, ensuring reliable access to quality healthcare solutions.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/healthcare/products"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#084548] transition-colors hover:bg-healthcare-tint"
              >
                <span>{t('common.requestQuote')}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                to="/healthcare/tenders"
                className="inline-flex min-h-[44px] items-center rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {lang === 'fr'
                  ? 'Appels d’offres & B2B'
                  : 'Tenders & Procurement'}
              </Link>
            </div>
          </div>

          {/* Mission & Indian Ocean Vision */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B4E4E6]">
                {lang === 'fr' ? 'Notre Mission' : 'Our Mission'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                {HEALTHCARE_OVERVIEW.mission[lang]}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B4E4E6]">
                {lang === 'fr' ? 'Vision Régionale' : 'Indian Ocean Vision'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/85 sm:text-base">
                {HEALTHCARE_OVERVIEW.vision[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CertificationStrip />

      {/* Product Categories Gateway */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-healthcare">
              {lang === 'fr'
                ? 'Portefeuille Produits B2B'
                : 'B2B Product Portfolio'}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {lang === 'fr'
                ? 'Consommables, équipements hospitaliers et laboratoire.'
                : 'Consumables, hospital equipment, and laboratory supply.'}
            </h2>
          </div>
          <Link
            to="/healthcare/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-healthcare hover:text-healthcare-dark whitespace-nowrap shrink-0"
          >
            <span>
              {lang === 'fr' ? 'Voir tout le catalogue' : 'Browse full catalogue'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {categoryCards.map((cat, index) => (
            <Link
              key={cat.id}
              to={`/healthcare/products?category=${cat.id}`}
              className="group flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 transition-colors hover:border-healthcare/60"
            >
              <div>
                <p className="text-xs font-semibold text-healthcare tabular-nums">
                  0{index + 1}.
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  {cat.label[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {cat.summary[lang]}
                </p>
              </div>
              <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-healthcare">
                <span>
                  {lang === 'fr' ? 'Explorer la gamme' : 'View category items'}
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <ArcDivider accent="healthcare" />

      {/* Five Healthcare Services */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-healthcare">
            {lang === 'fr'
              ? 'Capacités Opérationnelles'
              : 'Distribution Capabilities'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            {lang === 'fr'
              ? 'Cinq piliers au service des établissements de santé.'
              : 'Five operational pillars serving hospitals and clinics.'}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HEALTHCARE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
            >
              <div>
                <p className="text-xs font-semibold text-healthcare tabular-nums">
                  {service.number}.
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                  {service.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {service.summary[lang]}
                </p>
              </div>
              <ul className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
                {service.deliverables.map((item, idx) => (
                  <li key={idx}>— {item[lang]}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <ArcDivider accent="healthcare" />

      <ColdChainStory />

      <RfqDrawer />
    </>
  );
}
