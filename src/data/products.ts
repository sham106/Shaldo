import type { LocalizedString } from './home';

export type ProductCategory = 'Consumables' | 'Equipment' | 'Laboratory';

export interface HealthcareProduct {
  id: string;
  category: ProductCategory;
  name: LocalizedString;
}

/**
 * Source: Shaldo Ltd Company Profile, "Product Categories".
 * One entry per item named in the profile. Nothing else is listed.
 */
export const PRODUCT_CATEGORIES: {
  id: 'All' | ProductCategory;
  label: LocalizedString;
  items?: LocalizedString;
}[] = [
  {
    id: 'All',
    label: { en: 'All Categories', fr: 'Toutes catégories' },
  },
  {
    id: 'Consumables',
    label: { en: 'Medical Consumables', fr: 'Consommables médicaux' },
    items: {
      en: 'Syringes, gloves, dressings, catheters, masks, disposables.',
      fr: 'Seringues, gants, pansements, cathéters, masques, produits à usage unique.',
    },
  },
  {
    id: 'Equipment',
    label: { en: 'Hospital Equipment', fr: 'Équipements hospitaliers' },
    items: {
      en: 'Examination tables, suction machines, nebulizers, sterilization units.',
      fr: 'Tables d’examen, aspirateurs médicaux, nébuliseurs, unités de stérilisation.',
    },
  },
  {
    id: 'Laboratory',
    label: { en: 'Laboratory Items', fr: 'Articles de laboratoire' },
    items: {
      en: 'Test kits, reagents, centrifuges, diagnostic tools, test tubes, pipettes.',
      fr: 'Kits de test, réactifs, centrifugeuses, outils de diagnostic, tubes à essai, pipettes.',
    },
  },
];

export const CUSTOM_SOURCING_NOTE: LocalizedString = {
  en: 'Custom sourcing for specific product requirements.',
  fr: 'Approvisionnement sur mesure pour des besoins produits spécifiques.',
};

export const HEALTHCARE_PRODUCTS: HealthcareProduct[] = [
  { id: 'syringes', category: 'Consumables', name: { en: 'Syringes', fr: 'Seringues' } },
  { id: 'gloves', category: 'Consumables', name: { en: 'Gloves', fr: 'Gants' } },
  { id: 'dressings', category: 'Consumables', name: { en: 'Dressings', fr: 'Pansements' } },
  { id: 'catheters', category: 'Consumables', name: { en: 'Catheters', fr: 'Cathéters' } },
  { id: 'masks', category: 'Consumables', name: { en: 'Masks', fr: 'Masques' } },
  { id: 'disposables', category: 'Consumables', name: { en: 'Disposables', fr: 'Produits à usage unique' } },
  { id: 'examination-tables', category: 'Equipment', name: { en: 'Examination tables', fr: 'Tables d’examen' } },
  { id: 'suction-machines', category: 'Equipment', name: { en: 'Suction machines', fr: 'Aspirateurs médicaux' } },
  { id: 'nebulizers', category: 'Equipment', name: { en: 'Nebulizers', fr: 'Nébuliseurs' } },
  { id: 'sterilization-units', category: 'Equipment', name: { en: 'Sterilization units', fr: 'Unités de stérilisation' } },
  { id: 'test-kits', category: 'Laboratory', name: { en: 'Test kits', fr: 'Kits de test' } },
  { id: 'reagents', category: 'Laboratory', name: { en: 'Reagents', fr: 'Réactifs' } },
  { id: 'centrifuges', category: 'Laboratory', name: { en: 'Centrifuges', fr: 'Centrifugeuses' } },
  { id: 'diagnostic-tools', category: 'Laboratory', name: { en: 'Diagnostic tools', fr: 'Outils de diagnostic' } },
  { id: 'test-tubes', category: 'Laboratory', name: { en: 'Test tubes', fr: 'Tubes à essai' } },
  { id: 'pipettes', category: 'Laboratory', name: { en: 'Pipettes', fr: 'Pipettes' } },
];
