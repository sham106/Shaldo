import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { ArcDivider } from '@/src/components/ui/ArcDivider';
import {
  FAQ_ITEMS,
  INSIGHT_GUIDES,
  type InsightCategory,
} from '@/src/data/faq';

type FilterValue = 'All' | InsightCategory;

export default function InsightsPage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const [filter, setFilter] = useState<FilterValue>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    FAQ_ITEMS[0]?.id ?? null
  );

  const filterTabs: { id: FilterValue; en: string; fr: string }[] = [
    { id: 'All', en: 'All Topics', fr: 'Tous les sujets' },
    { id: 'Immigration', en: 'Immigration & Permits', fr: 'Immigration & Permis' },
    { id: 'Corporate', en: 'Corporate & Tax', fr: 'Entreprise & Fiscalité' },
    { id: 'Healthcare', en: 'Healthcare Supply', fr: 'Approvisionnement Santé' },
  ];

  const filteredGuides = useMemo(
    () =>
      filter === 'All'
        ? INSIGHT_GUIDES
        : INSIGHT_GUIDES.filter((guide) => guide.category === filter),
    [filter]
  );

  const filteredFaqs = useMemo(
    () =>
      filter === 'All'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer[lang],
      },
    })),
  };

  return (
    <>
      <SeoHead
        title={t('routes.insights.title')}
        description={t('routes.insights.description')}
        jsonLd={faqJsonLd}
      />

      {/* Page Header & Topic Filter */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-navy">
              {t('routes.insights.kicker')}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-navy">
              {t('routes.insights.heading')}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {lang === 'fr'
                ? 'Guides pratiques et réponses aux questions fréquentes sur les permis à Maurice, la constitution de sociétés et la chaîne logistique médicale.'
                : 'Practical briefings and frequently asked questions covering Mauritius Occupation Permits, company incorporation, and healthcare procurement.'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'fr' ? 'Filtrer par domaine' : 'Filter by topic'}
            className="mt-8 inline-flex flex-wrap gap-1.5 rounded-lg border border-hairline bg-surface-muted p-1"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                    active
                      ? 'bg-navy text-white shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Insights Briefings */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-semibold text-navy">
          {lang === 'fr' ? 'Guides Pratiques' : 'Mauritius Briefings & Guides'}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredGuides.map((guide) => {
            const categoryAccent =
              guide.category === 'Healthcare'
                ? 'text-healthcare'
                : 'text-gold-text';

            return (
              <article
                key={guide.id}
                className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
              >
                <div>
                  <p className="text-xs font-semibold text-ink-muted">
                    <span className={categoryAccent}>{guide.category}</span> ·{' '}
                    <span>{guide.readTime[lang]}</span>
                  </p>
                  <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-navy">
                    {guide.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {guide.summary[lang]}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
                    {guide.keyTakeaways.map((point, idx) => (
                      <li key={idx}>— {point[lang]}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={guide.ctaTo}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${categoryAccent} hover:underline`}
                  >
                    <span>{guide.ctaLabel[lang]}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ArcDivider accent="navy" />

      {/* Accessible FAQ Accordion */}
      <section className="mx-auto max-w-[1240px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl font-semibold text-navy">
              {lang === 'fr'
                ? 'Questions Fréquentes'
                : 'Frequently Asked Questions'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {lang === 'fr'
                ? 'Besoin d’une analyse spécifique à votre dossier ou établissement ?'
                : 'Need specific advice for your company, permit application, or hospital procurement schedule?'}
            </p>
            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                <span>{t('common.contactUs')}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-hairline rounded-xl border border-hairline bg-surface">
              {filteredFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenFaqId(isOpen ? null : item.id)
                        }
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-surface-muted/50"
                      >
                        <div>
                          <span className="block text-xs font-semibold text-ink-subtle">
                            {item.category}
                          </span>
                          <span className="mt-0.5 block text-base font-semibold text-navy">
                            {item.question[lang]}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-5 pt-1 text-sm leading-relaxed text-ink-muted"
                      >
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
