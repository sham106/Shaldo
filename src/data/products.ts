import type { LocalizedString } from './home';

export type ProductCategory = 'Consumables' | 'Equipment' | 'Laboratory';

export interface HealthcareProduct {
  id: string;
  sku: string;
  category: ProductCategory;
  name: LocalizedString;
  shortSpec: LocalizedString;
  description: LocalizedString;
  packagingUnit: LocalizedString;
  standards: string[];
  storageNote: LocalizedString;
}

export const PRODUCT_CATEGORIES: {
  id: 'All' | ProductCategory;
  label: LocalizedString;
  summary: LocalizedString;
}[] = [
  {
    id: 'All',
    label: { en: 'All Categories', fr: 'Toutes catégories' },
    summary: {
      en: 'Complete B2B medical supply range across consumables, hospital equipment, and laboratory diagnostics.',
      fr: 'Gamme B2B complète : consommables médicaux, équipements hospitaliers et matériel de laboratoire.',
    },
  },
  {
    id: 'Consumables',
    label: { en: 'Medical Consumables', fr: 'Consommables Médicaux' },
    summary: {
      en: 'Single-use sterile syringes, examination and surgical gloves, dressings, catheters, masks, and ward disposables.',
      fr: 'Seringues stériles, gants d’examen et chirurgicaux, pansements, cathéters, masques et consommables à usage unique.',
    },
  },
  {
    id: 'Equipment',
    label: { en: 'Hospital Equipment', fr: 'Équipements Hospitaliers' },
    summary: {
      en: 'Clinical examination tables, medical suction machines, nebulizers, and hospital sterilization units.',
      fr: 'Tables d’examen clinique, aspirateurs médicaux, nébuliseurs et unités de stérilisation hospitalière.',
    },
  },
  {
    id: 'Laboratory',
    label: { en: 'Laboratory Items', fr: 'Articles de Laboratoire' },
    summary: {
      en: 'Diagnostic test kits, clinical reagents, benchtop centrifuges, diagnostic tools, test tubes, and precision pipettes.',
      fr: 'Tests diagnostiques, réactifs cliniques, centrifugeuses de paillasse, outils diagnostiques, tubes et pipettes de précision.',
    },
  },
];

export const HEALTHCARE_PRODUCTS: HealthcareProduct[] = [
  // Medical Consumables
  {
    id: 'cons-syringes',
    sku: 'SH-CON-001',
    category: 'Consumables',
    name: {
      en: 'Sterile Luer-Lock & Luer-Slip Syringes',
      fr: 'Seringues Stériles Luer-Lock & Luer-Slip',
    },
    shortSpec: {
      en: '2ml · 5ml · 10ml · 20ml · Individual blister pack',
      fr: '2 ml · 5 ml · 10 ml · 20 ml · Blister stérile individuel',
    },
    description: {
      en: 'Single-use medical-grade polypropylene syringes with smooth plunger seal and clear graduated barrel markings.',
      fr: 'Seringues à usage unique en polypropylène de grade médical avec graduation lisible et piston fluide.',
    },
    packagingUnit: {
      en: 'Box of 100 units / Bulk hospital cartons',
      fr: 'Boîte de 100 unités / Cartons hospitaliers',
    },
    standards: ['ISO 13485', 'CE Marked'],
    storageNote: {
      en: 'Dry ambient storage (15°C–25°C)',
      fr: 'Stockage sec ambiant (15°C–25°C)',
    },
  },
  {
    id: 'cons-gloves',
    sku: 'SH-CON-002',
    category: 'Consumables',
    name: {
      en: 'Powder-Free Nitrile Examination & Surgical Gloves',
      fr: 'Gants d’Examen & Chirurgicaux Nitrile Sans Poudre',
    },
    shortSpec: {
      en: 'Sizes S / M / L / XL · Textured fingertips',
      fr: 'Tailles S / M / L / XL · Extrémités texturées',
    },
    description: {
      en: 'Latex-free barrier protection engineered for clinical examinations, wards, and laboratory handling.',
      fr: 'Protection barrière sans latex adaptée aux examens cliniques, services hospitaliers et laboratoires.',
    },
    packagingUnit: {
      en: 'Dispenser box of 100 / Sterile pairs (surgical)',
      fr: 'Boîte distributrice de 100 / Paires stériles',
    },
    standards: ['ISO 13485', 'CE Marked'],
    storageNote: {
      en: 'Cool, dry storage away from UV light',
      fr: 'Stockage frais et sec à l’abri des UV',
    },
  },
  {
    id: 'cons-dressings',
    sku: 'SH-CON-003',
    category: 'Consumables',
    name: {
      en: 'Sterile Wound Dressings & Surgical Gauze',
      fr: 'Pansements Stériles & Compresses Chirurgicales',
    },
    shortSpec: {
      en: 'Absorbent non-woven & cotton gauze swabs',
      fr: 'Compresses non-tissées & gaze coton absorbante',
    },
    description: {
      en: 'High-absorbency sterile dressings, adhesive island dressings, and post-operative bandages for clinical wound care.',
      fr: 'Pansements stériles haute absorption, pansements adhésifs et bandes post-opératoires pour soins de plaies.',
    },
    packagingUnit: {
      en: 'Sterile pouches / Case lots',
      fr: 'Sachets stériles / Cartons institutionnels',
    },
    standards: ['CE Marked', 'WHO-GMP'],
    storageNote: {
      en: 'Controlled clean dry warehouse',
      fr: 'Entrepôt propre et sec contrôlé',
    },
  },
  {
    id: 'cons-catheters',
    sku: 'SH-CON-004',
    category: 'Consumables',
    name: {
      en: 'IV Cannulas & Urinary Foley Catheters',
      fr: 'Cathéters Veineux IV & Sondes Foley',
    },
    shortSpec: {
      en: '14G–24G IV cannulas · 2-way silicone/latex Foley',
      fr: 'Cathéters 14G–24G · Sondes 2 voies silicone/latex',
    },
    description: {
      en: 'Radiopaque medical-grade catheters and color-coded peripheral IV cannulas designed for reliable patient insertion.',
      fr: 'Sondes radio-opaques et cathéters périphériques codés par couleur pour une mise en place sûre.',
    },
    packagingUnit: {
      en: 'Sterile blister packs / Boxes of 50',
      fr: 'Blisters stériles / Boîtes de 50',
    },
    standards: ['ISO 13485', 'CE Marked'],
    storageNote: {
      en: 'Ambient controlled sterile storage',
      fr: 'Stockage stérile à température contrôlée',
    },
  },
  {
    id: 'cons-masks-disposables',
    sku: 'SH-CON-005',
    category: 'Consumables',
    name: {
      en: 'Surgical Face Masks & Clinical Disposables',
      fr: 'Masques Chirurgicaux & Consommables de Soins',
    },
    shortSpec: {
      en: '3-ply Type IIR masks · Isolation gowns · Shoe covers',
      fr: 'Masques 3 plis Type IIR · Blouses · Surchaussures',
    },
    description: {
      en: 'Fluid-resistant 3-ply surgical masks, disposable aprons, and clinical barrier consumables for infection control.',
      fr: 'Masques chirurgicaux 3 plis résistants aux projections, tabliers et consommables d’hygiène hospitalière.',
    },
    packagingUnit: {
      en: 'Boxes of 50 / Institutional cartons',
      fr: 'Boîtes de 50 / Cartons collectifs',
    },
    standards: ['CE Marked', 'ISO 13485'],
    storageNote: {
      en: 'Dry enclosed medical warehouse',
      fr: 'Entrepôt médical fermé et sec',
    },
  },

  // Hospital Equipment
  {
    id: 'equip-exam-table',
    sku: 'SH-EQP-101',
    category: 'Equipment',
    name: {
      en: 'Clinical Examination Tables',
      fr: 'Tables d’Examen Clinique',
    },
    shortSpec: {
      en: 'Adjustable backrest · Easy-clean antimicrobial upholstery',
      fr: 'Dossier réglable · Sellerie antimicrobienne lavable',
    },
    description: {
      en: 'Sturdy powder-coated steel or stainless clinical examination couches with paper-roll holder for outpatient clinics and wards.',
      fr: 'Tables d’examen robustes en acier traité ou inox avec porte-rouleau pour cabinets et services hospitaliers.',
    },
    packagingUnit: {
      en: 'Individual protective crate',
      fr: 'Caisse de protection individuelle',
    },
    standards: ['ISO 13485', 'CE Marked'],
    storageNote: {
      en: 'Pre-delivery inspection & assembly check',
      fr: 'Contrôle et vérification avant livraison',
    },
  },
  {
    id: 'equip-suction',
    sku: 'SH-EQP-102',
    category: 'Equipment',
    name: {
      en: 'Portable & Mobile Medical Suction Machines',
      fr: 'Aspirateurs Médicaux Mobiles & Portables',
    },
    shortSpec: {
      en: 'Oil-free piston pump · Overflow protection · Dual jars',
      fr: 'Pompe sans huile · Sécurité anti-débordement · Double bocal',
    },
    description: {
      en: 'Low-noise vacuum suction units equipped with autoclavable collection bottles and vacuum gauge for theatre and ward care.',
      fr: 'Unités d’aspiration silencieuses avec bocaux autoclavables et manomètre pour bloc et soins.',
    },
    packagingUnit: {
      en: 'Complete unit with tubing & filters',
      fr: 'Unité complète avec tubulures & filtres',
    },
    standards: ['CE Marked', 'ISO 13485'],
    storageNote: {
      en: 'Shock-protected warehouse racking',
      fr: 'Stockage protégé contre les chocs',
    },
  },
  {
    id: 'equip-nebulizer',
    sku: 'SH-EQP-103',
    category: 'Equipment',
    name: {
      en: 'Compressor & Ultrasonic Medical Nebulizers',
      fr: 'Nébuliseurs Médicaux à Compresseur & Ultrasoniques',
    },
    shortSpec: {
      en: 'Adult & paediatric masks · Fine aerosol particle output',
      fr: 'Masques adulte & pédiatrique · Aérosol haute finesse',
    },
    description: {
      en: 'Continuous-duty respiratory therapy nebulizer systems built for emergency rooms, clinics, and pulmonary wards.',
      fr: 'Systèmes de nébulisation respiratoire conçus pour urgences, cliniques et services de pneumologie.',
    },
    packagingUnit: {
      en: 'Single clinical unit / Multi-unit cartons',
      fr: 'Unité clinique / Cartons multi-unités',
    },
    standards: ['CE Marked', 'ISO 13485'],
    storageNote: {
      en: 'Clean indoor storage',
      fr: 'Stockage intérieur propre',
    },
  },
  {
    id: 'equip-sterilization',
    sku: 'SH-EQP-104',
    category: 'Equipment',
    name: {
      en: 'Tabletop & Vertical Steam Sterilization Units',
      fr: 'Autoclaves & Unités de Stérilisation à Vapeur',
    },
    shortSpec: {
      en: 'Class B / Class N cycles · Digital temperature-pressure control',
      fr: 'Cycles Classe B / Classe N · Régulation numérique',
    },
    description: {
      en: 'Automated steam autoclaves with stainless steel chamber and safety interlocks for dental clinics, theatres, and CSSD units.',
      fr: 'Autoclaves à vapeur automatisés avec cuve inox et verrouillage de sécurité pour cliniques et stérilisation.',
    },
    packagingUnit: {
      en: 'Crated unit with validation certificates',
      fr: 'Unité en caisse avec certificats de conformité',
    },
    standards: ['CE Marked', 'ISO 13485'],
    storageNote: {
      en: 'Handled on palletized heavy-equipment bays',
      fr: 'Stockage sur palettes équipements lourds',
    },
  },

  // Laboratory Items
  {
    id: 'lab-test-kits',
    sku: 'SH-LAB-201',
    category: 'Laboratory',
    name: {
      en: 'Rapid Diagnostic Test Kits & Assay Panels',
      fr: 'Kits de Tests Diagnostiques Rapides',
    },
    shortSpec: {
      en: 'Cassette & strip formats · Sealed desiccant foil pouches',
      fr: 'Format cassette & bandelette · Sachets scellés',
    },
    description: {
      en: 'Point-of-care and laboratory screening test kits supplied with buffer vials, droppers, and batch traceability documentation.',
      fr: 'Tests de dépistage rapide pour laboratoire et soins de proximité avec réactifs tampons et traçabilité par lot.',
    },
    packagingUnit: {
      en: 'Kits of 25 or 40 tests',
      fr: 'Coffrets de 25 ou 40 tests',
    },
    standards: ['CE-IVD', 'WHO-GMP', 'ISO 13485'],
    storageNote: {
      en: 'Temperature-controlled storage (2°C–8°C / 2°C–30°C per assay)',
      fr: 'Stockage à température contrôlée (2°C–8°C ou selon notice)',
    },
  },
  {
    id: 'lab-reagents',
    sku: 'SH-LAB-202',
    category: 'Laboratory',
    name: {
      en: 'Clinical Chemistry & Haematology Reagents',
      fr: 'Réactifs de Biochimie Clinique & Hématologie',
    },
    shortSpec: {
      en: 'Lot-certified cold-chain reagents · CoA included',
      fr: 'Réactifs certifiés sous chaîne du froid · Certificat d’analyse',
    },
    description: {
      en: 'Standardized diagnostic reagents and calibration controls maintained under monitored cold-chain conditions from receipt to lab.',
      fr: 'Réactifs diagnostiques et contrôles de calibration maintenus sous chaîne du froid surveillée jusqu’au laboratoire.',
    },
    packagingUnit: {
      en: 'Sealed reagent bottles / Temperature-logged packs',
      fr: 'Flacons scellés / Colis isothermes tracés',
    },
    standards: ['CE-IVD', 'ISO 13485'],
    storageNote: {
      en: 'Strict cold-chain 2°C–8°C',
      fr: 'Chaîne du froid stricte 2°C–8°C',
    },
  },
  {
    id: 'lab-centrifuges',
    sku: 'SH-LAB-203',
    category: 'Laboratory',
    name: {
      en: 'Benchtop Clinical Centrifuges & Diagnostic Tools',
      fr: 'Centrifugeuses de Paillasse & Outils Diagnostiques',
    },
    shortSpec: {
      en: 'Digital RPM/timer · Imbalance safety lock · 8–24 tube rotors',
      fr: 'Contrôle numérique RPM/minuterie · Sécurité balourd',
    },
    description: {
      en: 'Quiet brushless laboratory centrifuges and clinical diagnostic tools built for blood separation and routine pathology labs.',
      fr: 'Centrifugeuses de laboratoire sans balais et instruments diagnostiques pour séparation sanguine et analyses.',
    },
    packagingUnit: {
      en: 'Unit with rotor & user manual',
      fr: 'Unité complète avec rotor & manuel',
    },
    standards: ['CE Marked', 'ISO 13485'],
    storageNote: {
      en: 'Calibrated indoor storage',
      fr: 'Stockage intérieur protégé',
    },
  },
  {
    id: 'lab-tubes-pipettes',
    sku: 'SH-LAB-204',
    category: 'Laboratory',
    name: {
      en: 'Vacuum Blood Collection Tubes & Precision Pipettes',
      fr: 'Tubes de Prélèvement sous Vide & Pipettes de Précision',
    },
    shortSpec: {
      en: 'EDTA / SST / Citrate tubes · Adjustable micropipettes & tips',
      fr: 'Tubes EDTA / SST / Citrate · Micropipettes & cônes',
    },
    description: {
      en: 'Color-coded vacuum collection tubes, centrifuge tubes, and autoclavable single-channel pipettes with sterile filter tips.',
      fr: 'Tubes de prélèvement sous vide codés par couleur, tubes à centrifuger et micropipettes autoclavables.',
    },
    packagingUnit: {
      en: 'Racks of 100 tubes / Calibrated pipette sets',
      fr: 'Portoirs de 100 tubes / Coffrets pipettes',
    },
    standards: ['CE-IVD', 'ISO 13485'],
    storageNote: {
      en: 'Dry temperature-monitored shelf',
      fr: 'Rayonnage sec à température suivie',
    },
  },
];
