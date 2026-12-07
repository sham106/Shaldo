import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HEALTHCARE_CERTIFICATIONS } from '@/src/data/services';

export function CertificationStrip() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <section
      aria-label={
        lang === 'fr'
          ? 'Normes de certification des fabricants partenaires'
          : 'Partner manufacturer certification standards'
      }
      className="border-y border-hairline bg-surface"
    >
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 border-b border-hairline pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-healthcare">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'fr'
                ? 'Normes Fabricants Partenaires'
                : 'Manufacturer Quality Standards'}
            </span>
          </div>
          <p className="text-xs text-ink-muted">
            {lang === 'fr'
              ? 'Approvisionnement standardisé · Traçabilité par lot'
              : 'Standardized procurement · Full batch traceability'}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HEALTHCARE_CERTIFICATIONS.map((cert) => (
            <div key={cert.code} className="space-y-1.5">
              <p className="font-serif text-2xl font-semibold text-navy tabular-nums">
                {cert.code}
              </p>
              <h3 className="text-sm font-semibold text-healthcare">
                {cert.title[lang]}
              </h3>
              <p className="text-xs leading-relaxed text-ink-muted sm:text-sm">
                {cert.scope[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
