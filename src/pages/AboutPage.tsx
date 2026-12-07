import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { HOME_DATA } from '@/src/data/home';
import { HEALTHCARE_OVERVIEW } from '@/src/data/services';
import { SITE_CONFIG } from '@/src/data/site';

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  const leadershipSlots = [
    {
      id: 'leader-1',
      role: {
        en: 'Director / Healthcare Distribution Lead',
        fr: 'Direction / Pôle Distribution Santé',
      },
      note: {
        en: 'Placeholder slot reserved for approved executive biography and portrait.',
        fr: 'Emplacement réservé pour la biographie et le portrait validés.',
      },
    },
    {
      id: 'leader-2',
      role: {
        en: 'Director / Corporate & Immigration Advisory',
        fr: 'Direction / Pôle Entreprise & Immigration',
      },
      note: {
        en: 'Placeholder slot reserved for approved advisory profile and credentials.',
        fr: 'Emplacement réservé pour le profil conseil et les accréditations.',
      },
    },
  ];

  return (
    <>
      <SeoHead
        title={t('routes.about.title')}
        description={t('routes.about.description')}
      />

      {/* Editorial Intro */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-navy tabular-nums">
              {t('routes.about.kicker')}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-navy">
              {t('routes.about.heading')}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {lang === 'fr'
                ? 'Enregistrée en République de Maurice (BRN C24215048), Shaldo Ltd réunit deux pôles complémentaires : la distribution de produits médicaux pour le secteur de la santé et l’accompagnement juridique, fiscal et migratoire des entreprises et expatriés.'
                : 'Registered in the Republic of Mauritius (BRN C24215048), Shaldo Ltd operates two focused business lines under one accountable firm: regional medical distribution and Mauritian corporate and immigration facilitation.'}
            </p>
          </div>
        </div>
      </section>

      {/* Two Doors Under One Firm */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-7 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-healthcare">
                Shaldo Healthcare · {HEALTHCARE_OVERVIEW.tagline}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                {lang === 'fr'
                  ? 'Distribution Médicale & Océan Indien'
                  : 'Medical & Indian Ocean Distribution'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {HEALTHCARE_OVERVIEW.mission[lang]}{' '}
                {HEALTHCARE_OVERVIEW.vision[lang]}
              </p>
              <ul className="mt-5 space-y-2 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted sm:text-sm">
                <li>
                  —{' '}
                  {lang === 'fr'
                    ? 'Fabricants partenaires certifiés ISO 13485, CE et WHO-GMP'
                    : 'International manufacturers holding ISO 13485, CE & WHO-GMP standards'}
                </li>
                <li>
                  —{' '}
                  {lang === 'fr'
                    ? 'Consommables médicaux, équipements hospitaliers et laboratoire'
                    : 'Medical consumables, hospital equipment & laboratory supply'}
                </li>
                <li>
                  —{' '}
                  {lang === 'fr'
                    ? 'Entreposage conforme et chaîne du froid maîtrisée'
                    : 'Standardized storage & temperature-controlled logistics'}
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <Link
                to="/healthcare"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-healthcare px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-healthcare-dark"
              >
                <span>
                  {lang === 'fr' ? 'Explorer Shaldo Santé' : 'Explore Shaldo Healthcare'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-7 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold-text">
                {lang === 'fr'
                  ? 'Shaldo Services aux Entreprises & Immigration'
                  : 'Shaldo Corporate & Immigration Services'}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
                {lang === 'fr'
                  ? 'Constitution, Conformité & Permis à Maurice'
                  : 'Mauritius Incorporation, Compliance & Permits'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {lang === 'fr'
                  ? 'Accompagnement de bout en bout entièrement conforme au Companies Act, avec un interlocuteur unique auprès du CBRIS, de la MRA, de l’EDB, du Bureau de l’Immigration et de la NLTA.'
                  : 'End-to-end corporate administration fully compliant with the Companies Act, offering a single point of contact across CBRIS, MRA, EDB, Passport & Immigration Office, and NLTA.'}
              </p>
              <ul className="mt-5 space-y-2 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted sm:text-sm">
                <li>
                  —{' '}
                  {lang === 'fr'
                    ? 'Domestic, GBC, Authorised Companies, Partnerships & Sole Traders'
                    : 'Domestic, GBC, Authorised Companies, Partnerships & Sole Traders'}
                </li>
                <li>
                  —{' '}
                  {lang === 'fr'
                    ? 'Secrétariat juridique, dépôts BO, BRC, comptabilité TVA/TDS'
                    : 'Company secretary, BO/BRC filings & MRA VAT/TDS accounting'}
                </li>
                <li>
                  —{' '}
                  {lang === 'fr'
                    ? 'Occupation Permits, Permis de Résidence & installation'
                    : 'Occupation Permits, Residence Permits & relocation support'}
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <Link
                to="/corporate"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
              >
                <span>
                  {lang === 'fr'
                    ? 'Explorer Shaldo Entreprise'
                    : 'Explore Corporate Services'}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <ArcDivider accent="navy" />

      {/* Four Core Values */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-navy">
            {HOME_DATA.valuesSection.kicker[lang]}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            {lang === 'fr'
              ? 'Nos quatre valeurs fondamentales.'
              : 'Our four operating values.'}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_DATA.valuesSection.pillars.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-xl border border-hairline bg-surface p-6"
            >
              <p className="text-xs font-semibold text-gold-text tabular-nums">
                {pillar.number}.
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {pillar.body[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Clearly Marked Leadership Placeholder & Mauritius Registration */}
      <section className="mx-auto max-w-[1240px] px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-ink-muted">
              {lang === 'fr'
                ? 'Équipe Dirigeante (Emplacements Préparés)'
                : 'Leadership Profiles (Client Placeholder Slots)'}
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {leadershipSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-xl border border-dashed border-hairline bg-surface-muted/60 p-6"
                >
                  <p className="text-xs font-semibold text-navy">
                    {slot.role[lang]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                    {slot.note[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-hairline bg-surface p-6 lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-navy">
              {lang === 'fr' ? 'Immatriculation & Bureaux' : 'Corporate Registration'}
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-ink-muted">
                  {lang === 'fr' ? 'Raison sociale' : 'Legal Name'}
                </dt>
                <dd className="font-semibold text-navy">
                  {SITE_CONFIG.companyName} ({SITE_CONFIG.jurisdiction})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">BRN</dt>
                <dd className="font-semibold text-navy tabular-nums">
                  {SITE_CONFIG.brn}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">
                  {lang === 'fr' ? 'Adresses' : 'Mauritius Offices'}
                </dt>
                <dd className="text-ink-muted">
                  {SITE_CONFIG.addresses[0].street}, {SITE_CONFIG.addresses[0].country}
                  <br />
                  {SITE_CONFIG.addresses[1].street}, {SITE_CONFIG.addresses[1].country}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
