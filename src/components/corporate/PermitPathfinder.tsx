import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  PERMIT_CHOICES,
  RESIDENCY_SERVICES,
  type PermitChoice,
} from '@/src/data/corporate';

interface PermitPathfinderProps {
  onBookConsultation: (summary: string) => void;
}

export function PermitPathfinder({ onBookConsultation }: PermitPathfinderProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const [choice, setChoice] = useState<PermitChoice | null>(null);

  const service = choice
    ? RESIDENCY_SERVICES.find((s) => s.id === choice.serviceId)
    : null;
  const liaison = RESIDENCY_SERVICES.find((s) => s.id === 'edb-liaison');

  return (
    <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-wide text-gold-text">
            {lang === 'fr' ? 'Assistant permis' : 'Permit Pathfinder'}
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-navy">
            {lang === 'fr' ? 'Qui est concerné ?' : 'Who is applying?'}
          </h2>
        </div>
        {choice && (
          <button
            type="button"
            onClick={() => setChoice(null)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-hairline px-3 py-2 text-sm font-semibold text-ink hover:bg-surface-muted"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {lang === 'fr' ? 'Recommencer' : 'Start over'}
          </button>
        )}
      </div>

      {!choice && (
        <div
          role="radiogroup"
          aria-label={lang === 'fr' ? 'Qui est concerné ?' : 'Who is applying?'}
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PERMIT_CHOICES.map((option) => (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={false}
              onClick={() => setChoice(option)}
              className="min-h-[56px] rounded-lg border border-hairline bg-canvas px-4 py-3 text-left text-base font-semibold text-navy transition-colors hover:border-gold hover:bg-gold-tint/50"
            >
              {option.label[lang]}
            </button>
          ))}
        </div>
      )}

      {choice && service && (
        <div className="mt-6 rounded-xl bg-navy p-6 text-white" aria-live="polite">
          <p className="text-sm font-semibold tracking-wide text-[#F1CE8A]">
            {choice.label[lang]}
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold">
            {service.title[lang]}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-white/90">
            {service.description[lang]}
          </p>
          {liaison && (
            <p className="mt-4 border-t border-white/15 pt-4 text-base leading-relaxed text-white/90">
              <span className="font-semibold">{liaison.title[lang]}:</span>{' '}
              {liaison.description[lang]}
            </p>
          )}
          <button
            type="button"
            onClick={() =>
              onBookConsultation(
                lang === 'fr'
                  ? `Je souhaite réserver une consultation : ${choice.label.fr} — ${service.title.fr}.`
                  : `I would like to book a consultation: ${choice.label.en} — ${service.title.en}.`
              )
            }
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
          >
            {lang === 'fr' ? 'Réserver une consultation' : 'Book a consultation'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
