import { NavLink } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRfqStore } from '@/src/store/useRfqStore';

const HEALTHCARE_TABS = [
  { to: '/healthcare', end: true, en: 'Overview', fr: 'Aperçu' },
  {
    to: '/healthcare/products',
    end: false,
    en: 'Product Catalogue',
    fr: 'Catalogue Produits',
  },
  {
    to: '/healthcare/quality',
    end: false,
    en: 'Quality & Cold Chain',
    fr: 'Qualité & Chaîne du Froid',
  },
  {
    to: '/healthcare/tenders',
    end: false,
    en: 'Tenders & Procurement',
    fr: 'Appels d’Offres',
  },
];

export function HealthcareSubNav() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const items = useRfqStore((state) => state.items);
  const openDrawer = useRfqStore((state) => state.openDrawer);

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="border-b border-hairline bg-surface">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
        <nav
          aria-label={
            lang === 'fr'
              ? 'Navigation Shaldo Santé'
              : 'Shaldo Healthcare sections'
          }
          className="flex items-center gap-6"
        >
          {HEALTHCARE_TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 border-b-2 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-healthcare text-healthcare'
                    : 'border-transparent text-ink-muted hover:text-ink'
                }`
              }
            >
              {tab[lang]}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={openDrawer}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-md border border-healthcare/40 bg-healthcare-tint/70 px-3.5 py-1.5 text-xs font-semibold text-healthcare transition-colors hover:bg-healthcare hover:text-white whitespace-nowrap tabular-nums"
        >
          <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'fr' ? 'Panier Devis' : 'Quote Basket'} ({items.length}
            {totalUnits > 0 ? ` · ${totalUnits}` : ''})
          </span>
        </button>
      </div>
    </div>
  );
}
