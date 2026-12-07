import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { HealthcareSubNav } from '@/src/components/healthcare/HealthcareSubNav';
import { CertificationStrip } from '@/src/components/healthcare/CertificationStrip';
import { ColdChainStory } from '@/src/components/healthcare/ColdChainStory';
import { RfqDrawer } from '@/src/components/healthcare/RfqDrawer';

export default function HealthcareQualityPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  const qualityPillars = [
    {
      number: '01',
      title: {
        en: 'Manufacturer Qualification',
        fr: 'Qualification des Fabricants',
      },
      body: {
        en: 'We partner exclusively with reputable international manufacturers holding valid ISO, CE, and WHO-GMP accreditations, backed by Certificates of Analysis and conformity dossiers.',
        fr: 'Partenariat exclusif avec des fabricants internationaux détenant les certifications ISO, CE et WHO-GMP avec dossiers de conformité.',
      },
    },
    {
      number: '02',
      title: {
        en: 'Standardized Intake & Warehousing',
        fr: 'Réception & Entreposage Standardisés',
      },
      body: {
        en: 'Every incoming shipment undergoes seal verification, batch-code recording, and expiry inspection prior to segregated ambient or cold-room placement.',
        fr: 'Chaque arrivage fait l’objet d’un contrôle des scellés, numéros de lot et dates de péremption avant mise en stock ambiant ou réfrigéré.',
      },
    },
    {
      number: '03',
      title: {
        en: 'Temperature-Controlled Logistics',
        fr: 'Logistique à Température Contrôlée',
      },
      body: {
        en: 'Sensitive reagents, rapid test kits, and clinical products travel inside monitored thermal transport envelopes to hospitals and diagnostic labs.',
        fr: 'Les réactifs sensibles, tests rapides et produits cliniques voyagent en enveloppe thermique surveillée jusqu’aux hôpitaux et laboratoires.',
      },
    },
  ];

  return (
    <>
      <SeoHead
        title={t('routes.healthcareQuality.title')}
        description={t('routes.healthcareQuality.description')}
      />

      <HealthcareSubNav />

      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-healthcare">
            {t('routes.healthcareQuality.kicker')} · Access Health Equity
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-navy sm:text-5xl">
            {t('routes.healthcareQuality.heading')}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {lang === 'fr'
              ? 'La fiabilité clinique repose sur l’origine vérifiée des produits, des conditions de stockage maîtrisées et une livraison sans rupture thermique.'
              : 'Clinical safety depends on verified manufacturer provenance, disciplined storage controls, and unbroken temperature-controlled delivery.'}
          </p>
          <div className="mt-6">
            <Link
              to="/healthcare/products"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-healthcare px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-healthcare-dark"
            >
              <span>{t('common.requestQuote')}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {qualityPillars.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-hairline bg-surface p-6"
            >
              <p className="text-xs font-semibold text-healthcare tabular-nums">
                {item.number}.
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {item.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {item.body[lang]}
              </p>
            </article>
          ))}
        </div>
      </section>

      <CertificationStrip />

      <ArcDivider accent="healthcare" />

      <ColdChainStory />

      <RfqDrawer />
    </>
  );
}
