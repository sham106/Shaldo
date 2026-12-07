import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Plus, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  HEALTHCARE_PRODUCTS,
  PRODUCT_CATEGORIES,
  type HealthcareProduct,
  type ProductCategory,
} from '@/src/data/products';
import { useRfqStore } from '@/src/store/useRfqStore';

type CategoryFilter = 'All' | ProductCategory;

function resolveInitialCategory(param: string | null): CategoryFilter {
  if (
    param === 'Consumables' ||
    param === 'Equipment' ||
    param === 'Laboratory'
  ) {
    return param;
  }
  return 'All';
}

export function ProductCatalogue() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState<CategoryFilter>(() =>
    resolveInitialCategory(searchParams.get('category'))
  );
  const [query, setQuery] = useState('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const addItem = useRfqStore((state) => state.addItem);
  const openDrawer = useRfqStore((state) => state.openDrawer);
  const basketItems = useRfqStore((state) => state.items);

  const handleCategoryChange = (nextCategory: CategoryFilter) => {
    setCategory(nextCategory);
    if (nextCategory === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', nextCategory);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HEALTHCARE_PRODUCTS.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        item.name.en.toLowerCase().includes(q) ||
        item.name.fr.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.shortSpec.en.toLowerCase().includes(q) ||
        item.description.en.toLowerCase().includes(q) ||
        item.description.fr.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const handleAddToQuote = (product: HealthcareProduct) => {
    addItem(
      {
        id: product.id,
        sku: product.sku,
        name: product.name[lang],
        category: product.category,
      },
      1
    );
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((current) => (current === product.id ? null : current));
    }, 1800);
  };

  return (
    <div className="space-y-8">
      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-hairline bg-surface p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label={
            lang === 'fr' ? 'Catégories de produits' : 'Product categories'
          }
          className="flex flex-wrap gap-1.5 rounded-lg bg-surface-muted p-1"
        >
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                  active
                    ? 'bg-healthcare text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={
              lang === 'fr'
                ? 'Rechercher un produit ou SKU'
                : 'Search products or SKU'
            }
            placeholder={
              lang === 'fr'
                ? 'Rechercher (gants, centrifugeuse, SKU...)'
                : 'Search (gloves, autoclave, SKU...)'
            }
            className="min-h-[42px] w-full rounded-md border border-hairline bg-canvas py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:border-healthcare focus:outline-none"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
        <p className="tabular-nums">
          {filteredProducts.length}{' '}
          {lang === 'fr' ? 'référence(s) affichée(s)' : 'catalogue item(s) shown'}{' '}
          ·{' '}
          {lang === 'fr'
            ? 'Tarification B2B sur devis uniquement'
            : 'B2B quotation only — no online pricing'}
        </p>
        {basketItems.length > 0 && (
          <button
            type="button"
            onClick={openDrawer}
            className="font-semibold text-healthcare underline hover:text-healthcare-dark tabular-nums"
          >
            {lang === 'fr'
              ? `Ouvrir le panier devis (${basketItems.length})`
              : `Open quote basket (${basketItems.length})`}
          </button>
        )}
      </div>

      {/* Catalogue Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-hairline bg-surface p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-navy">
            {lang === 'fr'
              ? 'Aucun produit ne correspond à votre recherche.'
              : 'No products match your current filter.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('All');
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-hairline bg-surface px-4 py-2 text-sm font-semibold text-ink hover:bg-surface-muted"
          >
            {lang === 'fr' ? 'Réinitialiser les filtres' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const inBasket = basketItems.find((item) => item.id === product.id);
            const isJustAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6"
              >
                <div>
                  <p className="text-xs font-medium text-ink-muted tabular-nums">
                    <span className="font-semibold text-healthcare">
                      {product.sku}
                    </span>{' '}
                    · {product.category} · {product.standards.join(' / ')}
                  </p>

                  <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-navy">
                    {product.name[lang]}
                  </h3>

                  <p className="mt-1.5 text-xs font-semibold text-ink-muted">
                    {product.shortSpec[lang]}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {product.description[lang]}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-hairline pt-4">
                  <div className="space-y-1 text-xs text-ink-subtle">
                    <p>
                      <span className="font-semibold text-ink-muted">
                        {lang === 'fr' ? 'Conditionnement :' : 'Packaging:'}
                      </span>{' '}
                      {product.packagingUnit[lang]}
                    </p>
                    <p>
                      <span className="font-semibold text-ink-muted">
                        {lang === 'fr' ? 'Conservation :' : 'Storage:'}
                      </span>{' '}
                      {product.storageNote[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToQuote(product)}
                      className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                        isJustAdded
                          ? 'bg-navy text-white'
                          : 'bg-healthcare text-white hover:bg-healthcare-dark'
                      }`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {lang === 'fr' ? 'Ajouté au devis' : 'Added to quote'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            {lang === 'fr' ? 'Ajouter au devis' : 'Add to quote'}
                          </span>
                        </>
                      )}
                    </button>

                    {inBasket && (
                      <button
                        type="button"
                        onClick={openDrawer}
                        className="inline-flex min-h-[42px] items-center rounded-md border border-healthcare/40 bg-healthcare-tint px-3 py-2 text-xs font-semibold text-healthcare hover:bg-healthcare hover:text-white tabular-nums"
                      >
                        {inBasket.quantity} {lang === 'fr' ? 'en devis' : 'in RFQ'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
