import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { ConsultationForm } from '@/src/components/corporate/ConsultationForm';
import {
  COMPANY_STRUCTURES,
  CORPORATE_BENEFITS,
  CORPORATE_INTRO,
  CORPORATE_SECTION,
  CORPORATE_SERVICES,
} from '@/src/data/corporate';

export default function CorporatePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const consultationRef = useRef<HTMLElement>(null);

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
            <p className="text-sm font-semibold tracking-wide text-[#F1CE8A]">
              {CORPORATE_INTRO.partner[lang]}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-white">
              {CORPORATE_INTRO.headline[lang]}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              {CORPORATE_INTRO.summary[lang]}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#consultation"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
              >
                <span>{CORPORATE_INTRO.cta[lang]}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <Link
                to="/immigration"
                className="inline-flex min-h-[44px] items-center rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {lang === 'fr' ? 'Trouver mon permis' : 'Find your permit'}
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

      {/* Company structures + services (flyer section 01) */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-gold-text">01</p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
            {CORPORATE_SECTION.title[lang]}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {CORPORATE_SECTION.intro[lang]}
          </p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={lang === 'fr' ? 'Structures juridiques' : 'Company structures'}>
          {COMPANY_STRUCTURES.map((item) => (
            <li
              key={item.en}
              className="rounded-full border border-gold/40 bg-gold-tint px-4 py-1.5 text-sm font-semibold text-navy"
            >
              {item[lang]}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CORPORATE_SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="rounded-xl border border-hairline bg-surface p-6"
            >
              <p className="text-sm font-semibold tracking-wider text-gold-text tabular-nums">
                {String(index + 1).padStart(2, '0')}.
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {service.title[lang]}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                {service.description[lang]}
              </p>
            </article>
          ))}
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
                ? CORPORATE_INTRO.cta.fr
                : CORPORATE_INTRO.cta.en}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {CORPORATE_INTRO.partner[lang]}
            </p>
          </div>
          <div className="lg:col-span-8">
            <ConsultationForm defaultFocus="corporate" />
          </div>
        </div>
      </section>
    </>
  );
}
