import { useTranslation } from 'react-i18next';

export function LanguageToggle() {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  const switchLanguage = (lng: 'en' | 'fr') => {
    if (currentLang !== lng) {
      void i18n.changeLanguage(lng);
    }
  };

  return (
    <div
      role="group"
      aria-label={t('common.languageLabel')}
      className="inline-flex items-center rounded-md border border-hairline bg-surface-muted p-0.5 shrink-0"
    >
      <button
        type="button"
        onClick={() => switchLanguage('en')}
        aria-pressed={currentLang === 'en'}
        className={`min-h-[34px] min-w-[36px] rounded-[5px] px-2.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
          currentLang === 'en'
            ? 'bg-surface text-navy shadow-xs'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLanguage('fr')}
        aria-pressed={currentLang === 'fr'}
        className={`min-h-[34px] min-w-[36px] rounded-[5px] px-2.5 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 ${
          currentLang === 'fr'
            ? 'bg-surface text-navy shadow-xs'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        FR
      </button>
    </div>
  );
}
