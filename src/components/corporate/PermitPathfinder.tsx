import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, RotateCcw, Square } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { PATHFINDER_COPY } from '@/src/data/permits';
import {
  evaluatePermitPathway,
  type DependentScope,
  type OperationalArrangement,
  type PermitProfile,
  type ReadinessLevel,
  type StayHorizon,
} from '@/src/lib/permitLogic';
import { usePathfinderStore } from '@/src/store/usePathfinderStore';

interface PermitPathfinderProps {
  onBookConsultation: (summary: string) => void;
}

const TOTAL_STEPS = 5;

export function PermitPathfinder({ onBookConsultation }: PermitPathfinderProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const shouldReduceMotion = useReducedMotion();

  const {
    step,
    completed,
    profile,
    arrangement,
    horizon,
    dependents,
    readiness,
    setStep,
    setCompleted,
    setProfile,
    setArrangement,
    setHorizon,
    setDependents,
    setReadiness,
    reset,
  } = usePathfinderStore();

  const [checkedDocs, setCheckedDocs] = useState<Record<number, boolean>>({});

  const result = evaluatePermitPathway({
    profile,
    arrangement,
    horizon,
    dependents,
    readiness,
  });

  const progressPercent = completed
    ? 100
    : Math.round(((step + 1) / TOTAL_STEPS) * 100);

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleRestart = () => {
    setCheckedDocs({});
    reset();
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS - 1) {
      setStep(step + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleBack = () => {
    if (completed) {
      setCompleted(false);
      setStep(TOTAL_STEPS - 1);
    } else if (step > 0) {
      setStep(step - 1);
    }
  };

  const renderStepContent = () => {
    if (step === 0) {
      const config = PATHFINDER_COPY.steps.profile;
      return (
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
            {config.title[lang]}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {config.options.map((opt) => {
              const selected = profile === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setProfile(opt.value as PermitProfile)}
                  aria-pressed={selected}
                  className={`flex min-h-[84px] flex-col items-start justify-center rounded-lg border p-4 text-left transition-colors ${
                    selected
                      ? 'border-navy bg-navy-soft/65 text-navy'
                      : 'border-hairline bg-surface hover:border-navy/40 hover:bg-surface-muted/50'
                  }`}
                >
                  <span className="text-sm font-semibold text-ink">
                    {opt.label[lang]}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {opt.detail[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (step === 1) {
      const config = PATHFINDER_COPY.steps.arrangement;
      return (
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
            {config.title[lang]}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-3">
            {config.options.map((opt) => {
              const selected = arrangement === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    setArrangement(opt.value as OperationalArrangement)
                  }
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${
                    selected
                      ? 'border-navy bg-navy-soft/65'
                      : 'border-hairline bg-surface hover:border-navy/40 hover:bg-surface-muted/50'
                  }`}
                >
                  <span className="text-sm font-semibold text-ink">
                    {opt.label[lang]}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {opt.detail[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (step === 2) {
      const config = PATHFINDER_COPY.steps.horizon;
      return (
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
            {config.title[lang]}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-3">
            {config.options.map((opt) => {
              const selected = horizon === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setHorizon(opt.value as StayHorizon)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${
                    selected
                      ? 'border-navy bg-navy-soft/65'
                      : 'border-hairline bg-surface hover:border-navy/40 hover:bg-surface-muted/50'
                  }`}
                >
                  <span className="text-sm font-semibold text-ink">
                    {opt.label[lang]}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {opt.detail[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    if (step === 3) {
      const config = PATHFINDER_COPY.steps.dependents;
      return (
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
            {config.title[lang]}
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-3">
            {config.options.map((opt) => {
              const selected = dependents === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDependents(opt.value as DependentScope)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${
                    selected
                      ? 'border-navy bg-navy-soft/65'
                      : 'border-hairline bg-surface hover:border-navy/40 hover:bg-surface-muted/50'
                  }`}
                >
                  <span className="text-sm font-semibold text-ink">
                    {opt.label[lang]}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {opt.detail[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    const config = PATHFINDER_COPY.steps.readiness;
    return (
      <div>
        <h3 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
          {config.title[lang]}
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {config.options.map((opt) => {
            const selected = readiness === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setReadiness(opt.value as ReadinessLevel)}
                aria-pressed={selected}
                className={`flex flex-col items-start rounded-lg border p-4 text-left transition-colors ${
                  selected
                    ? 'border-navy bg-navy-soft/65'
                    : 'border-hairline bg-surface hover:border-navy/40 hover:bg-surface-muted/50'
                }`}
              >
                <span className="text-sm font-semibold text-ink">
                  {opt.label[lang]}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {opt.detail[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8 lg:p-10">
      {/* Header & Progress Bar */}
      <div className="border-b border-hairline pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold-text">
              {PATHFINDER_COPY.eyebrow[lang]}
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-navy">
              {PATHFINDER_COPY.title[lang]}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-ink-muted tabular-nums">
              {completed
                ? lang === 'fr'
                  ? 'Résultat indicatif'
                  : 'Indicative Result'
                : lang === 'fr'
                  ? `Étape ${step + 1} sur ${TOTAL_STEPS}`
                  : `Step ${step + 1} of ${TOTAL_STEPS}`}
            </span>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Réinitialiser' : 'Reset'}</span>
            </button>
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
          {PATHFINDER_COPY.subtitle[lang]}
        </p>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-label={PATHFINDER_COPY.title[lang]}
          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted"
        >
          <div
            className="h-full bg-gold transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Wizard Steps or Result Card */}
      <div className="pt-8">
        {!completed ? (
          <motion.div
            key={step}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {renderStepContent()}

            <div className="mt-8 flex items-center justify-between border-t border-hairline pt-6">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Précédent' : 'Back'}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                <span>
                  {step === TOTAL_STEPS - 1
                    ? lang === 'fr'
                      ? 'Voir la recommandation'
                      : 'See recommended pathway'
                    : lang === 'fr'
                      ? 'Suivant'
                      : 'Next step'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="space-y-8"
          >
            {/* Primary Recommendation Header */}
            <div className="rounded-lg bg-navy p-6 text-white sm:p-8">
              <p className="text-xs font-semibold tracking-wide text-[#F1CE8A]">
                {result.authorityRoute[lang]}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
                {result.permitTitle[lang]}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {result.summary[lang]}
              </p>

              {(result.needsCompanyIncorporation ||
                result.includesDependentCoordination ||
                result.includesStaffFacilitation) && (
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-4 text-xs text-white/85">
                  {result.needsCompanyIncorporation && (
                    <span>
                      {lang === 'fr'
                        ? 'Inclut : Constitution de société (CBRIS)'
                        : 'Includes: Mauritius company incorporation (CBRIS)'}
                    </span>
                  )}
                  {result.includesDependentCoordination && (
                    <span>
                      {lang === 'fr'
                        ? '· Coordination des permis dépendants familiaux'
                        : '· Family dependent residence permit coordination'}
                    </span>
                  )}
                  {result.includesStaffFacilitation && (
                    <span>
                      {lang === 'fr'
                        ? '· Facilitation permis équipe & salariés'
                        : '· Corporate staff permit facilitation'}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Checklist & Steps Split */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h4 className="font-serif text-2xl font-semibold text-navy">
                  {lang === 'fr'
                    ? 'Liste indicative des pièces'
                    : 'Indicative Document Checklist'}
                </h4>
                <p className="mt-1 text-xs text-ink-muted">
                  {lang === 'fr'
                    ? 'Cochez les éléments dont vous disposez déjà avant votre entretien.'
                    : 'Check off documents you already have ready ahead of your consultation.'}
                </p>
                <ul className="mt-4 divide-y divide-hairline rounded-lg border border-hairline bg-canvas">
                  {result.documentChecklist.map((doc, idx) => {
                    const checked = Boolean(checkedDocs[idx]);
                    return (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => toggleDoc(idx)}
                          aria-pressed={checked}
                          className="flex min-h-[44px] w-full items-start gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-surface"
                        >
                          {checked ? (
                            <CheckSquare
                              className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={
                              checked ? 'text-ink-muted line-through' : 'text-ink'
                            }
                          >
                            {doc[lang]}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <h4 className="font-serif text-2xl font-semibold text-navy">
                  {lang === 'fr'
                    ? 'Prochaines étapes recommandées'
                    : 'Recommended Next Steps'}
                </h4>
                <ol className="mt-4 space-y-4">
                  {result.nextSteps.map((item, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-hairline bg-canvas p-4"
                    >
                      <p className="text-xs font-semibold text-gold-text tabular-nums">
                        0{idx + 1}.
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink">
                        {item[lang]}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Indicative Legal Disclaimer */}
            <div className="rounded-lg border border-hairline bg-gold-tint/55 p-4 text-xs leading-relaxed text-ink-muted">
              {PATHFINDER_COPY.disclaimer[lang]}
            </div>

            {/* Result Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Modifier mes réponses' : 'Adjust answers'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onBookConsultation(
                    `Permit Pathfinder result: ${result.permitTitle.en}\nProfile: ${profile} | Arrangement: ${arrangement} | Horizon: ${horizon} | Scope: ${dependents} | Readiness: ${readiness}`
                  )
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-6 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
              >
                <span>
                  {lang === 'fr' ? 'Prendre rendez-vous' : 'Book a consultation'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
