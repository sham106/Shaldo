import type { LocalizedString } from './home';

export type InsightCategory = 'Corporate' | 'Immigration' | 'Healthcare';

export interface InsightGuide {
  id: string;
  category: InsightCategory;
  readTime: LocalizedString;
  title: LocalizedString;
  summary: LocalizedString;
  keyTakeaways: LocalizedString[];
  ctaLabel: LocalizedString;
  ctaTo: string;
}

export interface FaqItem {
  id: string;
  category: InsightCategory;
  question: LocalizedString;
  answer: LocalizedString;
}

export const INSIGHT_GUIDES: InsightGuide[] = [
  {
    id: 'how-to-get-occupation-permit',
    category: 'Immigration',
    readTime: { en: '4 min guide', fr: 'Guide · 4 min' },
    title: {
      en: 'How to get an Occupation Permit in Mauritius',
      fr: 'Comment obtenir un Occupation Permit à Maurice',
    },
    summary: {
      en: 'An Occupation Permit (OP) combines work and residence authorisation into one card issued through the Economic Development Board (EDB) and Passport & Immigration Office under Investor, Professional, or Self-Employed categories.',
      fr: 'L’Occupation Permit (OP) réunit autorisation de travail et titre de résidence via l’Economic Development Board (EDB) et le Bureau de l’Immigration sous les catégories Investisseur, Professionnel ou Travailleur Indépendant.',
    },
    keyTakeaways: [
      {
        en: 'Confirm the correct category first: Investor (running an incorporated company), Professional (salaried Mauritius contract), or Self-Employed (solo consultancy).',
        fr: 'Valider la bonne catégorie en amont : Investisseur (société constituée), Professionnel (contrat salarié mauricien) ou Indépendant (activité solo).',
      },
      {
        en: 'Align corporate setup on CBRIS and local bank account opening before lodging the EDB application so initial transfer proof and BRC records match.',
        fr: 'Synchroniser la constitution sur CBRIS et l’ouverture du compte bancaire local avant le dépôt EDB afin d’aligner BRC et justificatifs d’apport.',
      },
      {
        en: 'Prepare apostilled civil status records, police clearance, qualifications, and local medical checks ahead of Passport & Immigration biometrics.',
        fr: 'Préparer actes d’état civil apostillés, extrait de casier judiciaire, diplômes et examens médicaux avant la biométrie.',
      },
    ],
    ctaLabel: {
      en: 'Try the Permit Pathfinder',
      fr: 'Lancer l’Assistant Permis',
    },
    ctaTo: '/immigration',
  },
  {
    id: 'mauritius-company-structure-guide',
    category: 'Corporate',
    readTime: { en: '3 min guide', fr: 'Guide · 3 min' },
    title: {
      en: 'Choosing between a Domestic Company, GBC, and Authorised Company',
      fr: 'Choisir entre Société Domestique, GBC et Authorised Company',
    },
    summary: {
      en: 'Selecting the right Mauritian vehicle depends on where your customers are located, whether local substance and resident directors are required, and how MRA tax residency applies.',
      fr: 'Le choix du véhicule juridique dépend de la localisation de vos clients, des exigences de substance locale, des administrateurs résidents et du statut fiscal MRA.',
    },
    keyTakeaways: [
      {
        en: 'Domestic Companies transact freely in Mauritius and internationally with at least one resident director and full Companies Act compliance.',
        fr: 'La société domestique opère librement à Maurice et à l’international avec au moins un administrateur résident.',
      },
      {
        en: 'Global Business Companies (GBC) suit cross-border investment and holding operations requiring Mauritius tax residency and FSC licensing.',
        fr: 'La Global Business Company (GBC) convient aux holdings et activités transfrontalières requérant la résidence fiscale et une licence FSC.',
      },
      {
        en: 'Authorised Companies apply where effective management and commercial operations remain entirely outside Mauritius.',
        fr: 'L’Authorised Company s’adresse aux activités dirigées et exploitées exclusivement hors du territoire mauricien.',
      },
    ],
    ctaLabel: {
      en: 'Compare Structures',
      fr: 'Comparer les Structures',
    },
    ctaTo: '/corporate',
  },
  {
    id: 'cold-chain-indian-ocean-supply',
    category: 'Healthcare',
    readTime: { en: '3 min guide', fr: 'Guide · 3 min' },
    title: {
      en: 'Maintaining quality and cold-chain integrity in hospital distribution',
      fr: 'Maintenir la qualité et la chaîne du froid en distribution hospitalière',
    },
    summary: {
      en: 'Reliable healthcare distribution across Mauritius and the Indian Ocean requires standardized manufacturer qualification, segregated storage zones, and monitored clinical transport.',
      fr: 'Une distribution médicale fiable à Maurice et dans l’océan Indien repose sur la qualification des fabricants, le stockage segmenté et le transport sous surveillance thermique.',
    },
    keyTakeaways: [
      {
        en: 'Source from international manufacturers verified under ISO 13485, CE, and WHO-GMP quality systems.',
        fr: 'S’approvisionner auprès de fabricants internationaux certifiés ISO 13485, CE et WHO-GMP.',
      },
      {
        en: 'Separate ambient consumables (15°C–25°C) from refrigerated diagnostic reagents and test kits (2°C–8°C) using FEFO stock rotation.',
        fr: 'Séparer consommables ambiants (15°C–25°C) et réactifs réfrigérés (2°C–8°C) selon la rotation FEFO.',
      },
      {
        en: 'Provide batch-matched delivery documentation directly to hospital pharmacies and diagnostic laboratories.',
        fr: 'Fournir des bons de livraison tracés par lot aux pharmacies hospitalières et laboratoires.',
      },
    ],
    ctaLabel: {
      en: 'Explore Quality & Cold Chain',
      fr: 'Voir Qualité & Chaîne du Froid',
    },
    ctaTo: '/healthcare/quality',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-op-timeline',
    category: 'Immigration',
    question: {
      en: 'What is the difference between an Occupation Permit and a Residence Permit in Mauritius?',
      fr: 'Quelle est la différence entre un Occupation Permit et un Permis de Résidence à Maurice ?',
    },
    answer: {
      en: 'An Occupation Permit grants combined authority to work and reside in Mauritius (for Investors, Professionals, and Self-Employed applicants), whereas a Residence Permit allows eligible non-citizens—such as Retired Non-Citizens (50+) and Dependents—to reside in Mauritius without taking local salaried employment.',
      fr: 'L’Occupation Permit autorise à la fois le travail et la résidence à Maurice (Investisseur, Professionnel, Indépendant), tandis que le Permis de Résidence permet aux Retraités Non-Citoyens (50 ans+) et aux Dépendants de résider à Maurice sans emploi salarié local.',
    },
  },
  {
    id: 'faq-family-dependents',
    category: 'Immigration',
    question: {
      en: 'Can my spouse and children obtain Dependent Residence Permits alongside my application?',
      fr: 'Mon conjoint et mes enfants peuvent-ils obtenir un Permis de Résidence Dépendant en même temps que ma demande ?',
    },
    answer: {
      en: 'Yes. Spouses, partners, and eligible children can apply for Dependent Residence Permits linked to an Occupation or Retired Residence Permit holder. Shaldo coordinates apostilled civil status checks and synchronized Passport & Immigration Office submissions.',
      fr: 'Oui. Le conjoint et les enfants éligibles peuvent solliciter un Permis de Résidence Dépendant rattaché au titulaire principal. Shaldo coordonne la vérification des actes apostillés et le dépôt conjoint auprès de l’Immigration.',
    },
  },
  {
    id: 'faq-company-compliance',
    category: 'Corporate',
    question: {
      en: 'What ongoing statutory filings does a Mauritius Domestic Company require after incorporation?',
      fr: 'Quelles sont les obligations statutaires continues d’une société domestique à Maurice après sa constitution ?',
    },
    answer: {
      en: 'Companies must maintain updated Beneficial Ownership (BO) registers, Business Registration Card (BRC) details on CBRIS, annual returns, financial statements or summaries, and applicable Mauritius Revenue Authority (MRA) VAT, TDS, PAYE, and corporate tax filings—all of which Shaldo manages as a single point of contact.',
      fr: 'Une société doit tenir à jour son registre des bénéficiaires effectifs (BO), ses informations BRC sur CBRIS, déposer ses rapports annuels et états financiers, et respecter ses déclarations MRA (TVA, TDS, PAYE, impôt sur les sociétés), l’ensemble étant assuré par Shaldo.',
    },
  },
  {
    id: 'faq-nlta-transfer',
    category: 'Corporate',
    question: {
      en: 'Does Shaldo handle vehicle registration and ownership transfers with the NLTA?',
      fr: 'Shaldo prend-il en charge les transferts de propriété et l’immatriculation de véhicules auprès de la NLTA ?',
    },
    answer: {
      en: 'Yes. Alongside corporate and accounting administration, we coordinate deed-of-sale documentation, road-tax verification, and National Land Transport Authority (NLTA) vehicle transfers for corporate fleets and relocating individuals.',
      fr: 'Oui. En complément de la gestion corporative et comptable, nous coordonnons les actes de vente, vérifications de vignettes et transferts auprès de la National Land Transport Authority (NLTA).',
    },
  },
  {
    id: 'faq-b2b-pricing',
    category: 'Healthcare',
    question: {
      en: 'Why are product prices not displayed on the Shaldo Healthcare catalogue?',
      fr: 'Pourquoi les prix ne sont-ils pas affichés publiquement dans le catalogue Shaldo Santé ?',
    },
    answer: {
      en: 'Shaldo Healthcare operates exclusively as a B2B and institutional medical distributor. Pricing depends on order volumes, pack configurations, tender terms, and delivery schedules across Mauritius or the Indian Ocean. Use the Quote Basket to request a tailored B2B quotation.',
      fr: 'Shaldo Santé opère exclusivement en distribution médicale B2B et institutionnelle. Les tarifs varient selon les volumes, conditionnements, appels d’offres et fréquences de livraison. Le Panier Devis permet d’obtenir une offre adaptée.',
    },
  },
  {
    id: 'faq-quality-certs',
    category: 'Healthcare',
    question: {
      en: 'Which quality certifications do your medical manufacturers hold?',
      fr: 'Quelles certifications qualité détiennent vos fabricants médicaux partenaires ?',
    },
    answer: {
      en: 'We source medical consumables, hospital equipment, and laboratory items from reputable international manufacturers compliant with ISO 13485, CE Marking, and WHO-GMP standards, supported by batch documentation and temperature-controlled handling.',
      fr: 'Nous travaillons avec des fabricants internationaux reconnus conformes aux référentiels ISO 13485, marquage CE et WHO-GMP, accompagnés d’une traçabilité par lot et d’une logistique à température contrôlée.',
    },
  },
];
