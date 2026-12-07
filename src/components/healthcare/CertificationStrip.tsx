import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  HEALTHCARE_QUALITY,
  HEALTHCARE_STANDARDS,
} from '@/src/data/healthcare';

export function CertificationStrip() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <section
      aria-label={HEALTHCARE_QUALITY.heading[lang]}
      className="border-y border-hairline bg-surface"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-start gap-3 md:max-w-2xl">
          <ShieldCheck
            className="mt-1 h-6 w-6 shrink-0 text-healthcare"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            {HEALTHCARE_QUALITY.manufacturers[lang]}
          </p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {HEALTHCARE_STANDARDS.map((standard) => (
            <li
              key={standard.code}
              className="rounded-lg border border-healthcare/30 bg-healthcare-tint px-5 py-2.5 font-serif text-xl font-semibold text-navy"
            >
              {standard.code}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
