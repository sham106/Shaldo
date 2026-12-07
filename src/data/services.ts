import type { LocalizedString } from './home';

export interface ServiceOffering {
  id: string;
  number: string;
  title: LocalizedString;
  summary: LocalizedString;
  deliverables: LocalizedString[];
}

export interface ProcessStage {
  step: string;
  title: LocalizedString;
  description: LocalizedString;
  responsibleParty: LocalizedString;
}

export const CORPORATE_SERVICES: ServiceOffering[] = [
  {
    id: 'incorporation',
    number: '01',
    title: {
      en: 'Company Incorporation & Registration',
      fr: 'Constitution & Enregistrement de Sociétés',
    },
    summary: {
      en: 'Full setup of Domestic Companies, GBCs, Authorised Companies, Partnerships, and Sole Traders in Mauritius.',
      fr: 'Création complète de sociétés domestiques, GBC, Authorised Companies, Partnerships et entreprises individuelles à Maurice.',
    },
    deliverables: [
      {
        en: 'Name clearance, constitution drafting, and CBRIS incorporation',
        fr: 'Réservation de dénomination, rédaction des statuts et dépôt CBRIS',
      },
      {
        en: 'Business Registration Card (BRC) issuance and statutory registers',
        fr: 'Obtention de la BRC et établissement des registres statutaires',
      },
    ],
  },
  {
    id: 'administration',
    number: '02',
    title: {
      en: 'Directors & Shareholders Administration',
      fr: 'Administration des Dirigeants & Actionnaires',
    },
    summary: {
      en: 'Appointment, resignation, or change of directors/shareholders, share allotments, and share transfers.',
      fr: 'Nomination, démission ou modification d’administrateurs/actionnaires, attributions et cessions d’actions.',
    },
    deliverables: [
      {
        en: 'Director and shareholder appointment, resignation, and change filings',
        fr: 'Dépôts de nomination, démission et changement d’administrateurs/actionnaires',
      },
      {
        en: 'Share allotments, share transfers, and statutory register updates',
        fr: 'Émissions et cessions d’actions et mise à jour des registres',
      },
    ],
  },
  {
    id: 'statutory-filings',
    number: '03',
    title: {
      en: 'Statutory Filings & Annual Returns',
      fr: 'Dépôts Statutaires & Rapports Annuels',
    },
    summary: {
      en: 'Preparation and submission of annual returns, financial statements, and statutory registers.',
      fr: 'Préparation et soumission des rapports annuels, états financiers et registres statutaires.',
    },
    deliverables: [
      {
        en: 'Annual returns and financial statement submissions',
        fr: 'Préparation et dépôt des rapports annuels et états financiers',
      },
      {
        en: 'Upkeep of mandatory company statutory registers',
        fr: 'Tenue conforme des registres statutaires obligatoires',
      },
    ],
  },
  {
    id: 'restructuring-amendments',
    number: '04',
    title: {
      en: 'Corporate Restructuring & Amendments',
      fr: 'Restructuration & Modifications Statutaires',
    },
    summary: {
      en: 'Change of company name, registered office address, business nature, constitution, and share capital.',
      fr: 'Changement de dénomination, siège social, objet/nature d’activité, statuts et capital social.',
    },
    deliverables: [
      {
        en: 'Company name, registered office address, and business nature amendments',
        fr: 'Modification de nom, d’adresse du siège et de nature d’activité',
      },
      {
        en: 'Constitution amendments and share capital restructuring',
        fr: 'Refonte des statuts et restructuration du capital social',
      },
    ],
  },
  {
    id: 'company-secretary',
    number: '05',
    title: {
      en: 'Company Secretary & Compliance',
      fr: 'Secrétariat Juridique & Conformité',
    },
    summary: {
      en: 'Board resolutions, minutes, Beneficial Ownership (BO) filings, and Business Registration Card (BRC) updates.',
      fr: 'Résolutions du conseil, procès-verbaux, déclarations de bénéficiaires effectifs (BO) et mises à jour BRC.',
    },
    deliverables: [
      {
        en: 'Board resolutions, meeting minutes, and corporate secretarial records',
        fr: 'Rédaction des résolutions, procès-verbaux et actes de secrétariat',
      },
      {
        en: 'Beneficial Ownership (BO) filings and Business Registration Card (BRC) updates',
        fr: 'Dépôts BO et mises à jour de la Business Registration Card (BRC)',
      },
    ],
  },
  {
    id: 'cbris-portal',
    number: '06',
    title: {
      en: 'Complete CBRIS Portal Management',
      fr: 'Gestion Complète du Portail CBRIS',
    },
    summary: {
      en: 'Licences, certificates of current standing, strike-off/winding-up filings, and all other CBRD/CBRIS services.',
      fr: 'Licences, certificats de bonne situation (current standing), radiations/liquidations et tous services CBRD/CBRIS.',
    },
    deliverables: [
      {
        en: 'Licences and certificates of current standing via CBRD/CBRIS',
        fr: 'Obtention de licences et certificats de current standing CBRD/CBRIS',
      },
      {
        en: 'Strike-off, winding-up filings, and ongoing CBRIS portal management',
        fr: 'Formalités de radiation, liquidation et gestion continue du portail CBRIS',
      },
    ],
  },
  {
    id: 'accounting-mra',
    number: '07',
    title: {
      en: 'Accounting Services & MRA Compliance',
      fr: 'Services Comptables & Conformité MRA',
    },
    summary: {
      en: 'Bookkeeping, financial statement preparation, VAT/TDS returns, and MRA tax compliance support.',
      fr: 'Tenue de livres, préparation des états financiers, déclarations TVA/TDS et appui fiscal MRA.',
    },
    deliverables: [
      {
        en: 'Monthly bookkeeping and financial statement preparation',
        fr: 'Tenue comptable régulière et préparation des états financiers',
      },
      {
        en: 'VAT/TDS returns and Mauritius Revenue Authority (MRA) tax compliance',
        fr: 'Déclarations TVA/TDS et conformité fiscale auprès de la MRA',
      },
    ],
  },
  {
    id: 'nlta-vehicles',
    number: '08',
    title: {
      en: 'Vehicle Transfer & Registration (NLTA)',
      fr: 'Transfert & Immatriculation de Véhicules (NLTA)',
    },
    summary: {
      en: 'Complete NLTA ownership transfer, deed of sale processing, and motor vehicle registration formalities.',
      fr: 'Transfert de propriété NLTA complet, traitement des actes de vente et formalités d’immatriculation.',
    },
    deliverables: [
      {
        en: 'NLTA ownership transfer and deed of sale processing',
        fr: 'Mutation de propriété NLTA et traitement de l’acte de vente',
      },
      {
        en: 'Motor vehicle registration formalities aligned with corporate records',
        fr: 'Formalités complètes d’immatriculation automobile',
      },
    ],
  },
];

export const CORPORATE_BENEFITS = [
  {
    number: '01',
    title: {
      en: 'Fast Turnaround',
      fr: 'Exécution Rapide',
    },
    body: {
      en: 'Streamlined document preparation and prompt submission across CBRIS & EDB portals.',
      fr: 'Préparation structurée des pièces et dépôts rapides sur les portails CBRIS et EDB.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Fully Compliant with the Companies Act',
      fr: 'Pleinement Conforme au Companies Act',
    },
    body: {
      en: 'Strict adherence to the Mauritius Companies Act and statutory regulatory frameworks.',
      fr: 'Respect strict du Companies Act mauricien et des cadres réglementaires statutaires.',
    },
  },
  {
    number: '03',
    title: {
      en: 'End-to-End Support',
      fr: 'Accompagnement de Bout en Bout',
    },
    body: {
      en: 'Single point of contact from company incorporation to work and residence permits.',
      fr: 'Un interlocuteur unique de la constitution de société aux permis de travail et de résidence.',
    },
  },
];

export const CORPORATE_TIMELINE: ProcessStage[] = [
  {
    step: '01',
    title: {
      en: 'First Message & Scoping',
      fr: 'Premier Échange & Cadrage',
    },
    description: {
      en: 'Confirm your business activity, corporate entity type, or permit pathway and agree on scope and timelines.',
      fr: 'Définition de votre activité, forme juridique ou catégorie de permis et validation du calendrier.',
    },
    responsibleParty: {
      en: 'Client & Shaldo Advisory Desk',
      fr: 'Client & Équipe Conseil Shaldo',
    },
  },
  {
    step: '02',
    title: {
      en: 'Document Preparation & Verification',
      fr: 'Préparation & Vérification des Pièces',
    },
    description: {
      en: 'Receive a tailored checklist, draft constitutions or business plans, and pre-check KYC, apostilles, and medical/qualification records.',
      fr: 'Remise de la liste de pièces, rédaction des statuts ou plans d’affaires et contrôle KYC complet.',
    },
    responsibleParty: {
      en: 'Shaldo Compliance Team',
      fr: 'Équipe Conformité Shaldo',
    },
  },
  {
    step: '03',
    title: {
      en: 'Portal & Authority Submission',
      fr: 'Dépôt sur Portails & Autorités',
    },
    description: {
      en: 'Lodgement of incorporation dossiers via CBRIS or permit applications through the Economic Development Board and Immigration Office.',
      fr: 'Soumission des dossiers de création sur CBRIS ou des demandes de permis auprès de l’EDB et de l’Immigration.',
    },
    responsibleParty: {
      en: 'Shaldo Filing Desk',
      fr: 'Pôle Dépôts Shaldo',
    },
  },
  {
    step: '04',
    title: {
      en: 'EDB, CBRIS & Immigration Follow-Up',
      fr: 'Suivi EDB, CBRIS & Immigration',
    },
    description: {
      en: 'Direct liaison with officers to respond promptly to queries, arrange biometrics or medical appointments, and keep status transparent.',
      fr: 'Liaison directe avec les officiers pour répondre aux demandes, planifier la biométrie et assurer le suivi.',
    },
    responsibleParty: {
      en: 'Direct Authority Liaison',
      fr: 'Liaison Directe Autorités',
    },
  },
  {
    step: '05',
    title: {
      en: 'Approval & Ongoing Compliance',
      fr: 'Approbation & Suivi Continu',
    },
    description: {
      en: 'Collection of Certificate of Incorporation, BRC, or Occupation/Residence Permit, followed by MRA, VAT/TDS, and annual return upkeep.',
      fr: 'Remise du certificat, de la BRC ou du permis, suivie de la gestion MRA, TVA/TDS et obligations annuelles.',
    },
    responsibleParty: {
      en: 'Shaldo Retainer & Onboarding',
      fr: 'Accompagnement Post-Approbation',
    },
  },
];

export interface CertificationStandard {
  code: string;
  title: LocalizedString;
  scope: LocalizedString;
}

export interface ColdChainStage {
  step: string;
  id: 'manufacturer' | 'storage' | 'transport' | 'hospital';
  title: LocalizedString;
  temperatureBand: LocalizedString;
  summary: LocalizedString;
  controls: LocalizedString[];
}

export const HEALTHCARE_OVERVIEW = {
  tagline: 'Access Health Equity',
  mission: {
    en: 'To deliver quality, affordable medical products and dependable supply chain solutions.',
    fr: 'Fournir des produits médicaux fiables et accessibles grâce à des solutions d’approvisionnement rigoureuses.',
  },
  vision: {
    en: 'To be a leading, trusted healthcare distribution partner in the Indian Ocean region.',
    fr: 'Être un partenaire de distribution médicale de référence et de confiance dans l’océan Indien.',
  },
} as const;

export const HEALTHCARE_CERTIFICATIONS: CertificationStandard[] = [
  {
    code: 'ISO 13485',
    title: {
      en: 'Medical Device Quality Management',
      fr: 'Management Qualité des Dispositifs Médicaux',
    },
    scope: {
      en: 'Partner manufacturers audited for consistent medical device production, batch records, and traceability.',
      fr: 'Fabricants partenaires audités pour la constance de production, les dossiers de lot et la traçabilité.',
    },
  },
  {
    code: 'CE Marking',
    title: {
      en: 'European Conformity Standards',
      fr: 'Conformité Réglementaire Européenne (CE)',
    },
    scope: {
      en: 'Medical consumables, clinical equipment, and IVD laboratory items backed by technical conformity documentation.',
      fr: 'Consommables médicaux, équipements hospitaliers et dispositifs de diagnostic in vitro conformes aux directives.',
    },
  },
  {
    code: 'WHO-GMP',
    title: {
      en: 'World Health Organization Good Manufacturing Practice',
      fr: 'Bonnes Pratiques de Fabrication OMS (WHO-GMP)',
    },
    scope: {
      en: 'Standardized procurement prioritizing validated hygiene, sterilization integrity, and storage stability.',
      fr: 'Approvisionnement standardisé garantissant intégrité de stérilisation, hygiène et stabilité de conservation.',
    },
  },
];

export const HEALTHCARE_SERVICES: ServiceOffering[] = [
  {
    id: 'tender-b2b',
    number: '01',
    title: {
      en: 'Tender & B2B',
      fr: 'Appels d’Offres & B2B',
    },
    summary: {
      en: 'Servicing large-scale contracts and business partners with structured technical documentation and batch compliance.',
      fr: 'Exécution de contrats d’envergure et partenariats B2B avec documentation technique et traçabilité.',
    },
    deliverables: [
      {
        en: 'Tender dossier assembly, manufacturer authorisations, and batch certificates',
        fr: 'Constitution des dossiers d’appel d’offres, certificats et attestations fabricants',
      },
      {
        en: 'Volume framework agreements for multi-site hospital networks',
        fr: 'Contrats-cadres volumétriques pour réseaux hospitaliers et cliniques',
      },
    ],
  },
  {
    id: 'logistics-supply-chain',
    number: '02',
    title: {
      en: 'Logistics & Supply Chain',
      fr: 'Logistique & Chaîne d’Approvisionnement',
    },
    summary: {
      en: 'Efficient, reliable, and temperature-controlled delivery with proper medical storage and batch rotation.',
      fr: 'Livraison efficace, fiable et à température contrôlée avec stockage médical conforme.',
    },
    deliverables: [
      {
        en: 'Ambient and 2°C–8°C temperature-monitored storage zones',
        fr: 'Zones de stockage ambiant et réfrigéré 2°C–8°C sous surveillance',
      },
      {
        en: 'Scheduled island-wide clinical dispatch and regional Indian Ocean freight',
        fr: 'Livraisons cliniques planifiées à Maurice et expéditions océan Indien',
      },
    ],
  },
  {
    id: 'sourcing-procurement',
    number: '03',
    title: {
      en: 'Sourcing & Procurement',
      fr: 'Sourcing & Achats',
    },
    summary: {
      en: 'Custom sourcing for specific product requirements directly from reputable ISO, CE, and WHO-GMP international manufacturers.',
      fr: 'Approvisionnement sur mesure selon vos spécifications auprès de fabricants internationaux certifiés ISO, CE et WHO-GMP.',
    },
    deliverables: [
      {
        en: 'Supplier qualification, Certificates of Analysis (CoA), and shelf-life checks',
        fr: 'Qualification des fournisseurs, certificats d’analyse et contrôle des dates de péremption',
      },
      {
        en: 'Consolidation of consumables, equipment, and lab items into single shipments',
        fr: 'Consolidation des consommables, équipements et articles de laboratoire',
      },
    ],
  },
  {
    id: 'sector-supply',
    number: '04',
    title: {
      en: 'Sector Supply',
      fr: 'Approvisionnement Sectoriel',
    },
    summary: {
      en: 'Supplying public and private hospitals, clinics, and healthcare providers across Mauritius and the region.',
      fr: 'Approvisionnement des hôpitaux publics, cliniques privées et prestataires de soins.',
    },
    deliverables: [
      {
        en: 'Ward-ready packaging, clear batch labelling, and replenishment scheduling',
        fr: 'Conditionnement adapté aux services, étiquetage par lot et réassorts planifiés',
      },
      {
        en: 'Continuity planning for critical consumables and diagnostic reagents',
        fr: 'Planification de continuité pour consommables critiques et réactifs',
      },
    ],
  },
  {
    id: 'customer-support',
    number: '05',
    title: {
      en: 'Customer Support',
      fr: 'Support Client',
    },
    summary: {
      en: 'Dedicated after-sales support and customer care from initial quote and sampling to ongoing replenishment.',
      fr: 'Service après-vente et accompagnement client dédiés du devis initial jusqu’au réapprovisionnement.',
    },
    deliverables: [
      {
        en: 'Single Mauritius supply desk reachable via email, telephone, and WhatsApp',
        fr: 'Interlocuteur unique à Maurice joignable par e-mail, téléphone et WhatsApp',
      },
      {
        en: 'Documentation support for biomedical and hospital pharmacy teams',
        fr: 'Appui documentaire pour équipes biomédicales et pharmacies hospitalières',
      },
    ],
  },
];

export const COLD_CHAIN_STAGES: ColdChainStage[] = [
  {
    step: '01',
    id: 'manufacturer',
    title: {
      en: 'Certified Manufacturer Dispatch',
      fr: 'Expédition Fabricant Certifié',
    },
    temperatureBand: {
      en: 'Pre-shipment CoA & Lot Verification',
      fr: 'Vérification Certificat d’Analyse & Lot',
    },
    summary: {
      en: 'Products leave ISO, CE, and WHO-GMP audited manufacturing facilities with sealed packaging, batch codes, and expiry validation.',
      fr: 'Les produits quittent les sites certifiés ISO, CE et WHO-GMP sous emballage scellé avec traçabilité des lots.',
    },
    controls: [
      {
        en: 'Manufacturer quality release & conformity certificates checked prior to uplift',
        fr: 'Contrôle des certificats de conformité avant embarquement',
      },
      {
        en: 'Validated insulated air/sea packaging for reagents and test kits',
        fr: 'Emballages isothermes validés pour réactifs et kits diagnostiques',
      },
    ],
  },
  {
    step: '02',
    id: 'storage',
    title: {
      en: 'Standardized Medical Storage',
      fr: 'Stockage Médical Standardisé',
    },
    temperatureBand: {
      en: 'Ambient 15–25°C · Cold Room 2–8°C',
      fr: 'Ambiant 15–25°C · Chambre Froide 2–8°C',
    },
    summary: {
      en: 'Upon arrival in Mauritius, consignments undergo intake inspection and quarantine clearance before FEFO (First-Expired, First-Out) shelving.',
      fr: 'À l’arrivée à Maurice, chaque lot est inspecté avant mise en stock FEFO (premier périmé, premier sorti).',
    },
    controls: [
      {
        en: 'Continuous digital temperature & humidity logging across zones',
        fr: 'Enregistrement continu de température et d’hygrométrie',
      },
      {
        en: 'Segregated storage for sterile consumables, equipment, and diagnostics',
        fr: 'Zones dédiées pour consommables stériles, équipements et diagnostics',
      },
    ],
  },
  {
    step: '03',
    id: 'transport',
    title: {
      en: 'Temperature-Controlled Transport',
      fr: 'Transport à Température Contrôlée',
    },
    temperatureBand: {
      en: 'Monitored Transit Envelope',
      fr: 'Enveloppe Thermique Surveillée',
    },
    summary: {
      en: 'Orders are staged in calibrated thermal containers or refrigerated vehicles to preserve product stability across island and regional routes.',
      fr: 'Les commandes voyagent en caissons isothermes ou véhicules réfrigérés sur les axes mauriciens et régionaux.',
    },
    controls: [
      {
        en: 'Tamper-evident transit seals and transit temperature records',
        fr: 'Scellés d’intégrité et relevés thermiques de transport',
      },
      {
        en: 'Scheduled drop windows aligned with hospital receiving docks',
        fr: 'Créneaux de livraison coordonnés avec les réceptions hospitalières',
      },
    ],
  },
  {
    step: '04',
    id: 'hospital',
    title: {
      en: 'Hospital & Laboratory Handover',
      fr: 'Livraison Hôpital & Laboratoire',
    },
    temperatureBand: {
      en: 'Batch-Verified Clinical Sign-Off',
      fr: 'Réception Clinique Contrôlée',
    },
    summary: {
      en: 'Receiving pharmacy, CSSD, and laboratory teams verify batch numbers, expiry dates, and thermal integrity directly at handover.',
      fr: 'Les pharmacies hospitalières et laboratoires vérifient lots, péremptions et intégrité thermique dès la remise.',
    },
    controls: [
      {
        en: 'Delivery note matched to SKU, batch number, and manufacturer documentation',
        fr: 'Bon de livraison aligné avec références, lots et notices',
      },
      {
        en: 'Responsive after-delivery support for recurring replenishment',
        fr: 'Suivi réactif pour le réapprovisionnement périodique',
      },
    ],
  },
];

