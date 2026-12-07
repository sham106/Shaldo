import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  COMPANY_STRUCTURES,
  type CompanyStructureId,
} from '@/src/data/companyTypes';

interface CompanySetupExplorerProps {
  onSelectConsultation: (structureName: string) => void;
}

export function CompanySetupExplorer({
  onSelectConsultation,
}: CompanySetupExplorerProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const [selectedId, setSelectedId] = useState<CompanyStructureId>('domestic');

  const activeStructure =
    COMPANY_STRUCTURES.find((item) => item.id === selectedId) ??
    COMPANY_STRUCTURES[0];

  return (
    <div className="space-y-8">
      {/* Interactive Structure Selector Tabs */}
      <div
        role="tablist"
        aria-label={
          lang === 'fr'
            ? 'Comparateur de structures juridiques à Maurice'
            : 'Mauritius company structure selector'
        }
        className="flex flex-wrap gap-2 rounded-lg border border-hairline bg-surface-muted p-1.5"
      >
        {COMPANY_STRUCTURES.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[40px] flex-1 rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-navy text-white shadow-xs'
                  : 'text-ink-muted hover:bg-surface hover:text-ink'
              }`}
            >
              {item.shortLabel[lang]}
            </button>
          );
        })}
      </div>

      {/* Selected Structure Deep-Dive Card */}
      <div
        role="tabpanel"
        className="rounded-xl border border-hairline bg-surface p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-gold-text">
              {activeStructure.bestFor[lang]}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-navy">
              {activeStructure.name[lang]}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              {activeStructure.summary[lang]}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onSelectConsultation(activeStructure.name.en)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
              >
                <span>
                  {lang === 'fr'
                    ? `Consulter pour : ${activeStructure.shortLabel.fr}`
                    : `Book a consultation — ${activeStructure.shortLabel.en}`}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
                {lang === 'fr' ? 'Gouvernance & Direction' : 'Governance & Officers'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeStructure.governance[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
                {lang === 'fr' ? 'Responsabilité' : 'Liability Profile'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeStructure.liability[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
                {lang === 'fr' ? 'Fiscalité & Rapports' : 'Tax & Statutory Filings'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeStructure.taxAndReporting[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
                {lang === 'fr' ? 'Résidence & Permis' : 'Residency & Permits'}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {activeStructure.residencyRequirement[lang]}
              </p>
            </div>

            <div className="border-t border-hairline pt-4 sm:col-span-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
                    {lang === 'fr' ? 'Cas d’usage typiques' : 'Common Use Cases'}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-muted">
                    {activeStructure.idealUseCases.map((useCase, idx) => (
                      <li key={idx}>— {useCase[lang]}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
                    {lang === 'fr' ? 'Dépôts gérés par Shaldo' : 'Key Filings Managed'}
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-muted">
                    {activeStructure.keyFilings.map((filing, idx) => (
                      <li key={idx}>— {filing[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="overflow-x-auto rounded-xl border border-hairline bg-surface">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-hairline bg-surface-muted/70 text-xs font-semibold text-ink-muted">
              <th className="px-4 py-3.5">
                {lang === 'fr' ? 'Structure' : 'Structure'}
              </th>
              <th className="px-4 py-3.5">
                {lang === 'fr' ? 'Usage principal' : 'Primary Focus'}
              </th>
              <th className="px-4 py-3.5">
                {lang === 'fr' ? 'Responsabilité' : 'Liability'}
              </th>
              <th className="px-4 py-3.5 text-right">
                {lang === 'fr' ? 'Action' : 'Select'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {COMPANY_STRUCTURES.map((row) => {
              const isRowSelected = row.id === selectedId;
              return (
                <tr
                  key={row.id}
                  className={isRowSelected ? 'bg-gold-tint/45' : 'bg-surface'}
                >
                  <td className="px-4 py-3.5 font-semibold text-navy">
                    {row.name[lang]}
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {row.bestFor[lang]}
                  </td>
                  <td className="px-4 py-3.5 text-ink-muted">
                    {row.liability[lang]}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedId(row.id)}
                      className={`inline-flex min-h-[34px] items-center rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                        isRowSelected
                          ? 'bg-navy text-white'
                          : 'border border-hairline bg-surface text-ink hover:bg-surface-muted'
                      }`}
                    >
                      {isRowSelected
                        ? lang === 'fr'
                          ? 'Sélectionné'
                          : 'Selected'
                        : lang === 'fr'
                          ? 'Comparer'
                          : 'Inspect'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
