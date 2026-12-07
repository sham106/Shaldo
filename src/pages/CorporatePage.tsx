import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { CompanySetupExplorer } from '@/src/components/corporate/CompanySetupExplorer';
import { ProcessTimeline } from '@/src/components/corporate/ProcessTimeline';
import { ConsultationForm } from '@/src/components/corporate/ConsultationForm';
import { CORPORATE_BENEFITS, CORPORATE_SERVICES } from '@/src/data/services';

export default function CorporatePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const [prefilledNote, setPrefilledNote] = useState('');
  const consultationRef = useRef<HTMLElement>(null);

  const handleSelectStructure = (structureName: string) => {
    setPrefilledNote(
      lang === 'fr'
        ? `Structure juridique envisagée : ${structureName}. Merci de me contacter pour planifier une consultation.`
        : `Selected company structure: ${structureName}. Please advise on incorporation requirements, timeline, and fees.`
    );
    consultationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title={t('routes.corporate.title')}
        description={t('routes.corporate.description')}
      />

      {/* Corporate Division Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001D3D] via-[#002B57] to-[#003366] text-white">
        <ArcDivider
          variant="hero"
          className="absolute -right-24 -top-24 h-[520px] w-[520px]"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#F1CE8A]">
              {t('routes.corporate.kicker')} ·{' '}
              {lang === 'fr'
                ? 'Votre partenaire de confiance en services aux entreprises'
                : 'Your Trusted Corporate Services Partner'}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-white">
              {t('routes.corporate.heading')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {lang === 'fr'
                ? 'Enregistrement complet d’entreprise, conformité statutaire et facilitation des permis expatriés à Maurice — de la création sur CBRIS aux déclarations MRA et transferts NLTA.'
                : 'End-to-end business registration, statutory compliance, and expatriate permit facilitation in Mauritius — from CBRIS incorporation and BO governance to MRA tax filings and NLTA vehicle transfers.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#consultation"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
              >
                <span>{t('common.bookConsultation')}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <Link
                to="/immigration"
                className="inline-flex min-h-[44px] items-center rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {lang === 'fr'
                  ? 'Explorer l’Assistant Permis'
                  : 'Open Permit Pathfinder'}
              </Link>
            </div>
          </div>

          {/* Three Core Commitments */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/15 pt-8 md:grid-cols-3">
            {CORPORATE_BENEFITS.map((benefit) => (
              <div key={benefit.number} className="space-y-1.5">
                <p className="text-xs font-semibold tracking-wider text-[#F1CE8A] tabular-nums">
                  {benefit.number}.
                </p>
                <h2 className="font-serif text-xl font-semibold text-white">
                  {benefit.title[lang]}
                </h2>
                <p className="text-sm leading-relaxed text-white/80">
                  {benefit.body[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Company Setup Explorer */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-gold-text">
            {lang === 'fr'
              ? 'Comparateur Interactif'
              : 'Company Setup Explorer'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            {lang === 'fr'
              ? 'Comparez les véhicules juridiques mauriciens.'
              : 'Compare Mauritius company and business structures.'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {lang === 'fr'
              ? 'Sélectionnez une forme juridique pour examiner sa gouvernance, sa fiscalité et les dépôts statutaires associés.'
              : 'Select any entity type below to inspect governance rules, liability, MRA tax filings, and residency considerations.'}
          </p>
        </div>

        <div className="mt-8">
          <CompanySetupExplorer onSelectConsultation={handleSelectStructure} />
        </div>
      </section>

      <ArcDivider accent="gold" />

      {/* Corporate Administration & Compliance Scope */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-gold-text">
            {lang === 'fr'
              ? 'Services Corporatifs & Statutaires'
              : 'Corporate & Statutory Scope'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            {lang === 'fr'
              ? 'Gestion complète après constitution.'
              : 'End-to-end corporate administration and compliance.'}
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORPORATE_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold-text tabular-nums">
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

      <ArcDivider accent="gold" />

      {/* Animated Process Timeline */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-gold-text">
            {lang === 'fr' ? 'Parcours d’Accompagnement' : 'Delivery Process'}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            {lang === 'fr'
              ? 'Cinq étapes claires du premier message à l’approbation.'
              : 'Five clear stages from first message to approval.'}
          </h2>
        </div>

        <div className="mt-8">
          <ProcessTimeline />
        </div>
      </section>

      {/* Consultation Form Anchor */}
      <section
        id="consultation"
        ref={consultationRef}
        className="mx-auto max-w-[1240px] px-4 pb-20 pt-8 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-gold-text">
              {t('common.bookConsultation')}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-navy">
              {lang === 'fr'
                ? 'Planifier un échange avec notre bureau de Maurice.'
                : 'Schedule a review with our Mauritius corporate desk.'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {lang === 'fr'
                ? 'Indiquez la structure envisagée ou vos besoins de conformité CBRIS / MRA. Nous répondons directement sous format structuré.'
                : 'Share your entity goals or ongoing CBRIS, MRA, or NLTA requirements for a structured consultation response.'}
            </p>
          </div>
          <div className="lg:col-span-8">
            <ConsultationForm
              defaultFocus="corporate"
              prefilledNote={prefilledNote}
            />
          </div>
        </div>
      </section>
    </>
  );
}
