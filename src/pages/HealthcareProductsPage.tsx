import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { HealthcareSubNav } from '@/src/components/healthcare/HealthcareSubNav';
import { ProductCatalogue } from '@/src/components/healthcare/ProductCatalogue';
import { CertificationStrip } from '@/src/components/healthcare/CertificationStrip';
import { RfqDrawer } from '@/src/components/healthcare/RfqDrawer';

export default function HealthcareProductsPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <>
      <SeoHead
        title={t('routes.healthcareProducts.title')}
        description={t('routes.healthcareProducts.description')}
      />

      <HealthcareSubNav />

      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-healthcare">
            {t('routes.healthcareProducts.kicker')} · Access Health Equity
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-navy sm:text-5xl">
            {t('routes.healthcareProducts.heading')}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {lang === 'fr'
              ? 'Sélectionnez les références nécessaires à votre établissement pour constituer votre demande de devis B2B sans tarification publique. Sourcing sur mesure disponible pour vos besoins spécifiques.'
              : 'Filter by category or search by item name or SKU, then add items to your B2B quote basket for institutional pricing and lead times. Custom sourcing is also available for specific product requirements.'}
          </p>
        </div>

        <div className="mt-8">
          <ProductCatalogue />
        </div>
      </section>

      <CertificationStrip />

      <RfqDrawer />
    </>
  );
}
