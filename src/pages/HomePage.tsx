import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { SplitHero } from '@/src/components/home/SplitHero';
import { ValuesSection } from '@/src/components/home/ValuesSection';
import { TrustStrip } from '@/src/components/home/TrustStrip';
import { SITE_CONFIG } from '@/src/data/site';

export default function HomePage() {
  const { t } = useTranslation();

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.companyName,
    description: t('routes.home.description'),
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phones.map((p) => p.display),
    taxID: SITE_CONFIG.brn,
    address: SITE_CONFIG.addresses.map((addr) => ({
      '@type': 'PostalAddress',
      streetAddress: addr.street,
      addressCountry: 'MU',
    })),
    openingHours: ['Mo-Fr 08:30-16:30', 'Sa 09:00-12:00'],
  };

  return (
    <>
      <SeoHead
        title={t('routes.home.title')}
        description={t('routes.home.description')}
        jsonLd={localBusinessJsonLd}
      />

      <SplitHero />

      <ArcDivider accent="healthcare" />

      <ValuesSection />

      <ArcDivider accent="gold" />

      <TrustStrip />
    </>
  );
}
