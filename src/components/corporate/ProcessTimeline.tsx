import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CORPORATE_TIMELINE } from '@/src/data/services';

export function ProcessTimeline() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative">
      {/* Desktop horizontal connector line */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 top-7 hidden h-px bg-hairline lg:block"
      />

      <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {CORPORATE_TIMELINE.map((stage, index) => (
          <motion.li
            key={stage.step}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="relative flex flex-col justify-between rounded-xl border border-hairline bg-surface p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-navy text-xs font-semibold text-white tabular-nums">
                  {stage.step}
                </span>
                <span className="text-xs font-medium text-gold-text">
                  {stage.responsibleParty[lang]}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold text-navy">
                {stage.title[lang]}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                {stage.description[lang]}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
