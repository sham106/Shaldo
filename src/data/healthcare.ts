import type { LocalizedString } from './home';

/**
 * Source: Shaldo Ltd Company Profile (PDF). Wording follows the profile exactly;
 * French is a faithful translation of the same text and adds nothing.
 */

export interface ServiceOffering {
  id: string;
  number: string;
  title: LocalizedString;
  summary: LocalizedString;
}

export interface QualityStandard {
  code: string;
}

export interface ColdChainStage {
  step: string;
  id: 'manufacturer' | 'procurement' | 'storage' | 'transport' | 'hospital';
  title: LocalizedString;
  summary: LocalizedString;
}

export const HEALTHCARE_OVERVIEW = {
  tagline: 'Access Health Equity',
  about: {
    en: 'Founded in Mauritius, Shaldo Ltd is a trusted supplier and distributor of medical and healthcare products. We bridge the gap between innovation and accessibility, ensuring reliable access to quality healthcare solutions.',
    fr: 'Fondée à Maurice, Shaldo Ltd est un fournisseur et distributeur de confiance de produits médicaux et de santé. Nous comblons le fossé entre innovation et accessibilité, afin de garantir un accès fiable à des solutions de santé de qualité.',
  },
  mission: {
    en: 'Deliver quality, affordable medical products and dependable supply chain solutions.',
    fr: 'Fournir des produits médicaux de qualité et abordables ainsi que des solutions de chaîne d’approvisionnement fiables.',
  },
  vision: {
    en: 'To be a leading, trusted healthcare distribution partner in the Indian Ocean region.',
    fr: 'Être un partenaire de distribution de santé de premier plan et de confiance dans la région de l’océan Indien.',
  },
} as const;

export const HEALTHCARE_VALUES: {
  id: string;
  title: LocalizedString;
  body: LocalizedString;
}[] = [
  {
    id: 'integrity',
    title: { en: 'Integrity', fr: 'Intégrité' },
    body: {
      en: 'Upholding ethical business practices in all our interactions.',
      fr: 'Respecter des pratiques commerciales éthiques dans toutes nos interactions.',
    },
  },
  {
    id: 'reliability',
    title: { en: 'Reliability', fr: 'Fiabilité' },
    body: {
      en: 'Providing a dependable and consistent supply chain.',
      fr: 'Offrir une chaîne d’approvisionnement fiable et constante.',
    },
  },
  {
    id: 'quality',
    title: { en: 'Quality', fr: 'Qualité' },
    body: {
      en: 'Committing to the highest global standards.',
      fr: 'S’engager à respecter les normes mondiales les plus exigeantes.',
    },
  },
  {
    id: 'customer-focus',
    title: { en: 'Customer Focus', fr: 'Orientation client' },
    body: {
      en: 'Putting client and patient needs first.',
      fr: 'Placer les besoins des clients et des patients en premier.',
    },
  },
];

export const HEALTHCARE_QUALITY = {
  heading: {
    en: 'Our Commitment to Quality',
    fr: 'Notre engagement qualité',
  },
  manufacturers: {
    en: 'We collaborate with reputable international manufacturers to ensure product authenticity, safety, and compliance with global standards (ISO, CE, WHO-GMP).',
    fr: 'Nous collaborons avec des fabricants internationaux réputés afin de garantir l’authenticité, la sécurité des produits et leur conformité aux normes mondiales (ISO, CE, WHO-GMP).',
  },
  operations: {
    en: 'Our operations follow standardized procurement procedures, proper storage, and temperature-controlled logistics to guarantee product integrity at every stage.',
    fr: 'Nos opérations suivent des procédures d’approvisionnement standardisées, un stockage adapté et une logistique à température contrôlée afin de garantir l’intégrité des produits à chaque étape.',
  },
} as const;

export const HEALTHCARE_STANDARDS: QualityStandard[] = [
  { code: 'ISO' },
  { code: 'CE' },
  { code: 'WHO-GMP' },
];

export const HEALTHCARE_SERVICES: ServiceOffering[] = [
  {
    id: 'tender-b2b',
    number: '01',
    title: { en: 'Tender & B2B', fr: 'Appels d’offres & B2B' },
    summary: {
      en: 'Servicing large-scale contracts and business partners.',
      fr: 'Prise en charge de contrats de grande envergure et de partenaires commerciaux.',
    },
  },
  {
    id: 'logistics-supply-chain',
    number: '02',
    title: { en: 'Logistics & Supply Chain', fr: 'Logistique & chaîne d’approvisionnement' },
    summary: {
      en: 'Efficient, reliable, and temperature-controlled delivery.',
      fr: 'Livraison efficace, fiable et à température contrôlée.',
    },
  },
  {
    id: 'sourcing-procurement',
    number: '03',
    title: { en: 'Sourcing & Procurement', fr: 'Sourcing & approvisionnement' },
    summary: {
      en: 'Custom sourcing for specific product requirements.',
      fr: 'Approvisionnement sur mesure pour des besoins produits spécifiques.',
    },
  },
  {
    id: 'sector-supply',
    number: '04',
    title: { en: 'Sector Supply', fr: 'Approvisionnement du secteur' },
    summary: {
      en: 'Supplying public and private hospitals, clinics, and providers.',
      fr: 'Approvisionnement des hôpitaux, cliniques et prestataires publics et privés.',
    },
  },
  {
    id: 'customer-support',
    number: '05',
    title: { en: 'Customer Support', fr: 'Support client' },
    summary: {
      en: 'Dedicated after-sales support and customer care.',
      fr: 'Support après-vente dédié et service client.',
    },
  },
];

export const COLD_CHAIN_STAGES: ColdChainStage[] = [
  {
    step: '01',
    id: 'manufacturer',
    title: { en: 'International manufacturers', fr: 'Fabricants internationaux' },
    summary: {
      en: 'Reputable international manufacturers, compliant with global standards (ISO, CE, WHO-GMP).',
      fr: 'Fabricants internationaux réputés, conformes aux normes mondiales (ISO, CE, WHO-GMP).',
    },
  },
  {
    step: '02',
    id: 'procurement',
    title: { en: 'Standardized procurement', fr: 'Approvisionnement standardisé' },
    summary: {
      en: 'Standardized procurement procedures.',
      fr: 'Procédures d’approvisionnement standardisées.',
    },
  },
  {
    step: '03',
    id: 'storage',
    title: { en: 'Proper storage', fr: 'Stockage adapté' },
    summary: {
      en: 'Proper storage to guarantee product integrity.',
      fr: 'Un stockage adapté pour garantir l’intégrité des produits.',
    },
  },
  {
    step: '04',
    id: 'transport',
    title: { en: 'Temperature-controlled logistics', fr: 'Logistique à température contrôlée' },
    summary: {
      en: 'Efficient, reliable, and temperature-controlled delivery.',
      fr: 'Livraison efficace, fiable et à température contrôlée.',
    },
  },
  {
    step: '05',
    id: 'hospital',
    title: { en: 'Hospitals, clinics and providers', fr: 'Hôpitaux, cliniques et prestataires' },
    summary: {
      en: 'Supplying public and private hospitals, clinics, and providers.',
      fr: 'Approvisionnement des hôpitaux, cliniques et prestataires publics et privés.',
    },
  },
];
