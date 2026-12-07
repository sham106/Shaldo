import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HOME_DATA } from '@/src/data/home';
import { useSectionStore } from '@/src/store/useSectionStore';

export function IntentSwitcher() {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const setLastSection = useSectionStore((state) => state.setLastSection);
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  const handleSelect = (
    to: string,
    division: 'healthcare' | 'corporate'
  ) => {
    setLastSection(division);
    navigate(to);
  };

  return (
    <div className="mt-8 border-t border-hairline pt-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-xs font-semibold tracking-wide text-ink-muted shrink-0">
          {HOME_DATA.intentSwitcher.prompt[lang]}
        </p>

        <div
          role="group"
          aria-label={HOME_DATA.intentSwitcher.prompt[lang]}
          className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center"
        >
          {HOME_DATA.intentSwitcher.options.map((option) => {
            const accentHover =
              option.division === 'healthcare'
                ? 'hover:border-healthcare hover:bg-healthcare-tint/60'
                : 'hover:border-gold hover:bg-gold-tint/70';

            const iconAccent =
              option.division === 'healthcare'
                ? 'text-healthcare'
                : 'text-gold-text';

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelect(option.to, option.division)}
                className={`group inline-flex min-h-[44px] items-center justify-between gap-3 rounded-lg border border-hairline bg-surface px-4 py-2.5 text-left transition-colors duration-150 ${accentHover}`}
              >
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-semibold text-ink">
                    {option.label[lang]}
                  </span>
                  <span className="block whitespace-nowrap text-xs text-ink-muted">
                    {option.hint[lang]}
                  </span>
                </span>
                <ArrowUpRight
                  className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${iconAccent}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
