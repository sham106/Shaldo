import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HOME_DATA } from '@/src/data/home';

export function ValuesSection() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-xs font-semibold tracking-wide text-navy">
            {HOME_DATA.valuesSection.kicker[lang]}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            {HOME_DATA.valuesSection.heading[lang]}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {HOME_DATA.valuesSection.intro[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:col-span-8">
          {HOME_DATA.valuesSection.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="bg-surface p-6 sm:p-7"
            >
              <p className="text-xs font-semibold tracking-wider text-gold-text tabular-nums">
                {pillar.number}.
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {pillar.body[lang]}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
