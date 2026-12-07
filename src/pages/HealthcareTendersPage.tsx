import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { HealthcareSubNav } from '@/src/components/healthcare/HealthcareSubNav';
import { CertificationStrip } from '@/src/components/healthcare/CertificationStrip';
import { TenderEnquiryForm } from '@/src/components/healthcare/TenderEnquiryForm';
import { RfqDrawer } from '@/src/components/healthcare/RfqDrawer';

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
                ? 'Prise en charge de contrats de grande envergure et de partenaires commerciaux.'
                : 'Servicing large-scale contracts and business partners.'}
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
                ? 'Décrivez votre besoin et nous reviendrons vers vous.'
                : 'Tell us about your requirement and we will get back to you.'}
            </p>
            <ul className="space-y-2 border-t border-hairline pt-4 text-sm leading-relaxed text-ink-muted">
              <li>— {lang === 'fr' ? 'Approvisionnement des hôpitaux, cliniques et prestataires publics et privés.' : 'Supplying public and private hospitals, clinics, and providers.'}</li>
              <li>— {lang === 'fr' ? 'Approvisionnement sur mesure pour des besoins produits spécifiques.' : 'Custom sourcing for specific product requirements.'}</li>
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
