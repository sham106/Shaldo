import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Building2, ClipboardCheck, Factory, Snowflake, Truck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  COLD_CHAIN_STAGES,
  HEALTHCARE_QUALITY,
  type ColdChainStage,
} from '@/src/data/healthcare';

function StageIcon({ id }: { id: ColdChainStage['id'] }) {
  const iconClass = 'h-5 w-5 text-healthcare shrink-0';
  switch (id) {
    case 'manufacturer':
      return <Factory className={iconClass} aria-hidden="true" />;
    case 'procurement':
      return <ClipboardCheck className={iconClass} aria-hidden="true" />;
    case 'storage':
      return <Snowflake className={iconClass} aria-hidden="true" />;
    case 'transport':
      return <Truck className={iconClass} aria-hidden="true" />;
    case 'hospital':
      return <Building2 className={iconClass} aria-hidden="true" />;
  }
}

function StaticColdChainList({ lang }: { lang: 'en' | 'fr' }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
      {COLD_CHAIN_STAGES.map((stage) => (
        <article
          key={stage.id}
          className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-healthcare tabular-nums">
                {stage.step}.
              </span>
              <StageIcon id={stage.id} />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
              {stage.title[lang]}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {stage.summary[lang]}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

function AnimatedColdChainTrack({ lang }: { lang: 'en' | 'fr' }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 85%', 'end 45%'],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.12, 1]);

  return (
    <div ref={trackRef} className="mt-8">
      {/* Scroll-driven horizontal cold-chain progress track on desktop */}
      <div
        aria-hidden="true"
        className="mb-6 hidden h-1 w-full overflow-hidden rounded-full bg-hairline lg:block"
      >
        <motion.div
          className="h-full origin-left bg-healthcare"
          style={{ scaleX: lineScaleX }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        {COLD_CHAIN_STAGES.map((stage, index) => (
          <motion.article
            key={stage.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-healthcare tabular-nums">
                  {stage.step}.
                </span>
                <StageIcon id={stage.id} />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
                {stage.title[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {stage.summary[lang]}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export function ColdChainStory() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-healthcare">
          {lang === 'fr'
            ? 'Notre chaîne d’approvisionnement'
            : 'Our supply chain'}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-navy sm:text-4xl">
          {lang === 'fr'
            ? 'Des fabricants aux hôpitaux, cliniques et prestataires.'
            : 'From manufacturer to hospitals, clinics, and providers.'}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          {lang === 'fr'
            ? HEALTHCARE_QUALITY.operations.fr
            : HEALTHCARE_QUALITY.operations.en}
        </p>
      </div>

      {shouldReduceMotion ? (
        <StaticColdChainList lang={lang} />
      ) : (
        <AnimatedColdChainTrack lang={lang} />
      )}
    </section>
  );
}
