import { Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { HealthcareSubNav } from '@/src/components/healthcare/HealthcareSubNav';
import { CertificationStrip } from '@/src/components/healthcare/CertificationStrip';
import { TenderEnquiryForm } from '@/src/components/healthcare/TenderEnquiryForm';
import { RfqDrawer } from '@/src/components/healthcare/RfqDrawer';
import { downloadCapabilityStatementPdf } from '@/src/lib/capabilityStatement';

export default function HealthcareTendersPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <>
      <SeoHead
        title={t('routes.healthcareTenders.title')}
        description={t('routes.healthcareTenders.description')}
      />

      <HealthcareSubNav />

      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-healthcare">
              {t('routes.healthcareTenders.kicker')} · Access Health Equity
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-navy sm:text-5xl">
              {t('routes.healthcareTenders.heading')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {lang === 'fr'
                ? 'Shaldo Santé accompagne les hôpitaux publics, cliniques privées et réseaux de santé régionaux avec une documentation technique complète et des délais maîtrisés.'
                : 'Shaldo Healthcare partners with public hospitals, private clinics, and regional healthcare providers through standardized tender documentation and dependable supply.'}
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              type="button"
              onClick={downloadCapabilityStatementPdf}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-navy bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'fr'
                  ? 'Télécharger la Fiche Capacités (PDF)'
                  : 'Download Capability Statement (PDF)'}
              </span>
            </button>
            <p className="mt-2 text-xs text-ink-subtle">
              {lang === 'fr'
                ? 'Document PDF récapitulatif (modèle indicatif)'
                : 'Client-side capability summary PDF (placeholder)'}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <h2 className="font-serif text-2xl font-semibold text-navy">
              {lang === 'fr'
                ? 'Soumission & Demandes Institutionnelles'
                : 'Institutional & Tender Desk'}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {lang === 'fr'
                ? 'Partagez votre référence d’appel d’offres, la date limite de soumission et les catégories concernées pour recevoir nos spécifications et disponibilités.'
                : 'Provide your tender reference, submission deadline, and product lot scope to coordinate manufacturer documentation and commercial proposals.'}
            </p>
            <ul className="space-y-2 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
              <li>
                —{' '}
                {lang === 'fr'
                  ? 'Certificats ISO 13485, CE et WHO-GMP fournis sur demande'
                  : 'ISO 13485, CE & WHO-GMP certificates prepared per lot'}
              </li>
              <li>
                —{' '}
                {lang === 'fr'
                  ? 'Hôpitaux publics, cliniques privées et laboratoires'
                  : 'Public hospitals, private clinics & diagnostic centres'}
              </li>
              <li>
                —{' '}
                {lang === 'fr'
                  ? 'Livraison Maurice & logistique régionale océan Indien'
                  : 'Mauritius distribution & Indian Ocean regional dispatch'}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-8">
            <TenderEnquiryForm />
          </div>
        </div>
      </section>

      <CertificationStrip />

      <RfqDrawer />
    </>
  );
}
