import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { HOME_DATA } from '@/src/data/home';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import { useSectionStore } from '@/src/store/useSectionStore';
import { IntentSwitcher } from './IntentSwitcher';

type ActiveDoor = 'healthcare' | 'corporate' | null;

export function SplitHero() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const [activeDoor, setActiveDoor] = useState<ActiveDoor>(null);
  const setLastSection = useSectionStore((state) => state.setLastSection);

  const handleDoorActivate = (doorId: 'healthcare' | 'corporate') => {
    setActiveDoor(doorId);
  };

  return (
    <section className="border-b border-hairline bg-surface">
      <div className="mx-auto max-w-[1240px] px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        {/* Top Editorial Proposition */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-ink-muted tabular-nums">
            {HOME_DATA.hero.eyebrow[lang]}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-navy">
            {HOME_DATA.hero.headline[lang]}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {HOME_DATA.hero.subheadline[lang]}
          </p>
        </div>

        {/* One-Click Intent Switcher */}
        <IntentSwitcher />

        {/* Interactive Split-Door Panels */}
        <div
          className="mt-8 flex flex-col gap-4 lg:min-h-[450px] lg:flex-row lg:items-stretch lg:gap-5"
          onMouseLeave={() => setActiveDoor(null)}
        >
          {HOME_DATA.doors.map((door) => {
            const isHealthcare = door.id === 'healthcare';
            const isExpanded = activeDoor === door.id;
            const isReceded = activeDoor !== null && activeDoor !== door.id;

            const flexClass = isExpanded
              ? 'lg:flex-[1.35]'
              : isReceded
                ? 'lg:flex-[0.82]'
                : 'lg:flex-1';

            const surfaceClass = isHealthcare
              ? 'bg-gradient-to-br from-[#084548] via-[#0B5E62] to-[#0D7377] text-white'
              : 'bg-gradient-to-br from-[#001D3D] via-[#002B57] to-[#003366] text-white';

            const primaryButtonClass = isHealthcare
              ? 'bg-white text-[#084548] hover:bg-healthcare-tint'
              : 'bg-gold text-navy-deep hover:bg-gold-hover';

            const secondaryLinkClass = isHealthcare
              ? 'border-white/30 text-white hover:bg-white/10'
              : 'border-gold/45 text-white hover:bg-white/10';

            return (
              <motion.article
                key={door.id}
                layout
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => handleDoorActivate(door.id)}
                onFocus={() => handleDoorActivate(door.id)}
                onClick={() => handleDoorActivate(door.id)}
                className={`relative flex flex-col justify-between overflow-hidden rounded-xl p-6 sm:p-8 lg:p-9 ${surfaceClass} ${flexClass}`}
              >
                {/* Decorative concentric arc motif inspired by brand geometry */}
                <ArcDivider
                  variant="hero"
                  className={`absolute -right-24 -top-20 h-[440px] w-[440px] transition-opacity duration-300 ${
                    isReceded ? 'opacity-40' : 'opacity-100'
                  }`}
                />

                {/* Top accent bar */}
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p
                      className={`text-xs font-semibold tracking-wide ${
                        isHealthcare ? 'text-[#B4E4E6]' : 'text-[#F1CE8A]'
                      }`}
                    >
                      {door.kicker[lang]}
                    </p>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {door.title[lang]}
                  </h2>

                  {door.tagline && (
                    <p className="mt-1.5 text-sm font-medium tracking-wide text-[#D4F1F2]">
                      {door.tagline[lang]}
                    </p>
                  )}

                  <p
                    className={`mt-4 max-w-xl text-sm leading-relaxed transition-opacity duration-200 sm:text-base ${
                      isReceded ? 'text-white/75' : 'text-white/90'
                    }`}
                  >
                    {door.summary[lang]}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm text-white/85">
                    {door.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`select-none font-medium ${
                            isHealthcare ? 'text-[#8FE0E3]' : 'text-gold'
                          }`}
                        >
                          —
                        </span>
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Door Actions */}
                <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={door.primaryCta.to}
                    onClick={(event) => {
                      event.stopPropagation();
                      setLastSection(door.id);
                    }}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${primaryButtonClass}`}
                  >
                    <span>{door.primaryCta.label[lang]}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    to={door.secondaryCta.to}
                    onClick={(event) => {
                      event.stopPropagation();
                      setLastSection(door.id);
                    }}
                    className={`inline-flex min-h-[44px] items-center rounded-md border px-4 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${secondaryLinkClass}`}
                  >
                    {door.secondaryCta.label[lang]}
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
