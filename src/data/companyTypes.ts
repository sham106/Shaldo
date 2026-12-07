import type { LocalizedString } from './home';

export type CompanyStructureId =
  | 'domestic'
  | 'gbc'
  | 'authorised'
  | 'partnership'
  | 'sole-trader';

export interface CompanyStructure {
  id: CompanyStructureId;
  name: LocalizedString;
  shortLabel: LocalizedString;
  bestFor: LocalizedString;
  summary: LocalizedString;
  governance: LocalizedString;
  liability: LocalizedString;
  taxAndReporting: LocalizedString;
  residencyRequirement: LocalizedString;
  idealUseCases: LocalizedString[];
  keyFilings: LocalizedString[];
}

export const COMPANY_STRUCTURES: CompanyStructure[] = [
  {
    id: 'domestic',
    name: {
      en: 'Domestic Company',
      fr: 'Société Domestique (Domestic)',
    },
    shortLabel: {
      en: 'Domestic',
      fr: 'Domestique',
    },
    bestFor: {
      en: 'Local operations, Mauritius market trading, and regional hubs',
      fr: 'Activités locales, marché mauricien et base régionale',
    },
    summary: {
      en: 'A standard Mauritius private or public company limited by shares, able to transact freely within Mauritius and internationally.',
      fr: 'Société mauricienne à responsabilité limitée par actions, habilitée à opérer librement à Maurice et à l’international.',
    },
    governance: {
      en: 'At least 1 director ordinarily resident in Mauritius; company secretary as applicable under the Companies Act.',
      fr: 'Au moins 1 administrateur résidant ordinairement à Maurice ; secrétaire juridique selon le Companies Act.',
    },
    liability: {
      en: 'Limited to unpaid share capital held by shareholders.',
      fr: 'Limitée au montant non libéré des actions détenues.',
    },
    taxAndReporting: {
      en: 'MRA corporate tax, VAT/TDS where applicable, annual financial summaries/statements, and CBRIS annual returns.',
      fr: 'Impôt sur les sociétés MRA, TVA/TDS le cas échéant, états financiers et dépôts annuels CBRIS.',
    },
    residencyRequirement: {
      en: 'Minimum one resident director required; eligible to sponsor Occupation Permits for expatriate staff.',
      fr: 'Au moins un administrateur résident requis ; éligible au parrainage d’Occupation Permits.',
    },
    idealUseCases: [
      {
        en: 'Trading, distribution, and local service businesses in Mauritius',
        fr: 'Commerce, distribution et services opérant sur le marché mauricien',
      },
      {
        en: 'Expatriate-founded ventures applying for an Investor Occupation Permit',
        fr: 'Entreprises fondées par des expatriés visant un Investor Occupation Permit',
      },
      {
        en: 'Holding local commercial leases, staff contracts, and vehicles',
        fr: 'Détention de baux commerciaux, contrats locaux et véhicules',
      },
    ],
    keyFilings: [
      {
        en: 'Name reservation & incorporation via CBRIS',
        fr: 'Réservation de nom et constitution via CBRIS',
      },
      {
        en: 'Beneficial Ownership (BO) & BRC registration',
        fr: 'Déclaration des bénéficiaires effectifs (BO) & carte BRC',
      },
      {
        en: 'MRA tax, VAT/TDS, and annual return filings',
        fr: 'Immatriculation fiscale MRA, TVA/TDS et rapports annuels',
      },
    ],
  },
  {
    id: 'gbc',
    name: {
      en: 'Global Business Company (GBC)',
      fr: 'Global Business Company (GBC)',
    },
    shortLabel: {
      en: 'GBC',
      fr: 'GBC',
    },
    bestFor: {
      en: 'Cross-border investment, holding, and international structuring',
      fr: 'Investissement transfrontalier, holding et structuration internationale',
    },
    summary: {
      en: 'A Mauritius tax-resident corporation licensed for cross-border activities, structured with FSC licensing and economic substance.',
      fr: 'Société résidente fiscale à Maurice agréée pour les activités internationales, avec licence FSC et substance économique.',
    },
    governance: {
      en: 'Minimum 2 resident directors in Mauritius, qualified company secretary, and licensed management company oversight.',
      fr: 'Minimum 2 administrateurs résidents à Maurice, secrétaire qualifié et société de gestion agréée.',
    },
    liability: {
      en: 'Limited to shareholder equity contribution.',
      fr: 'Limitée aux apports en capital des actionnaires.',
    },
    taxAndReporting: {
      en: 'Mauritius tax residency certificate eligibility, audited annual financial statements, and statutory FSC/CBRIS filings.',
      fr: 'Éligibilité au certificat de résidence fiscale, comptes annuels audités et dépôts FSC/CBRIS.',
    },
    residencyRequirement: {
      en: 'Requires Mauritian economic substance, local bank account, and resident directors.',
      fr: 'Exige une substance économique à Maurice, un compte bancaire local et des administrateurs résidents.',
    },
    idealUseCases: [
      {
        en: 'Regional holding structures across Africa and Asia',
        fr: 'Structures holdings régionales vers l’Afrique et l’Asie',
      },
      {
        en: 'Cross-border consulting, IP, or investment vehicles',
        fr: 'Activités de conseil international, propriété intellectuelle ou investissement',
      },
      {
        en: 'Groups utilizing Mauritius Double Taxation Avoidance Agreements',
        fr: 'Groupes s’appuyant sur le réseau de conventions fiscales de Maurice',
      },
    ],
    keyFilings: [
      {
        en: 'FSC Global Business Licence coordination',
        fr: 'Coordination de la licence Global Business auprès de la FSC',
      },
      {
        en: 'Audited financial statements & MRA tax return',
        fr: 'États financiers audités & déclaration fiscale MRA',
      },
      {
        en: 'Annual statutory returns & Beneficial Ownership updates',
        fr: 'Dépôts annuels statutaires & mise à jour BO',
      },
    ],
  },
  {
    id: 'authorised',
    name: {
      en: 'Authorised Company',
      fr: 'Authorised Company',
    },
    shortLabel: {
      en: 'Authorised',
      fr: 'Authorised',
    },
    bestFor: {
      en: 'Non-resident international operations controlled outside Mauritius',
      fr: 'Activités internationales dirigées et contrôlées hors de Maurice',
    },
    summary: {
      en: 'A corporate vehicle incorporated in Mauritius whose place of effective management and business activity remain outside Mauritius.',
      fr: 'Société constituée à Maurice dont la direction effective et les activités demeurent exclusivement hors de Maurice.',
    },
    governance: {
      en: 'Managed and controlled outside Mauritius; requires a registered agent in Mauritius for statutory liaison.',
      fr: 'Dirigée hors de Maurice ; requiert un agent enregistré à Maurice pour les formalités légales.',
    },
    liability: {
      en: 'Limited to share capital.',
      fr: 'Limitée au capital social.',
    },
    taxAndReporting: {
      en: 'Treated as non-resident for Mauritius tax purposes; annual return filing with MRA and statutory records maintained.',
      fr: 'Statut non-résident fiscal à Maurice ; dépôt annuel auprès de la MRA et tenue des registres statutaires.',
    },
    residencyRequirement: {
      en: 'Shareholders and place of effective management must sit outside Mauritius.',
      fr: 'Les actionnaires et la direction effective doivent être situés hors de Maurice.',
    },
    idealUseCases: [
      {
        en: 'International invoicing and cross-border trade outside Mauritius',
        fr: 'Facturation et négoce international hors du territoire mauricien',
      },
      {
        en: 'Asset or equity holding without Mauritius treaty access needs',
        fr: 'Détention d’actifs ou de participations sans recours aux conventions fiscales',
      },
    ],
    keyFilings: [
      {
        en: 'Authorised Company authorisation & registered agent appointment',
        fr: 'Autorisation statutaire et désignation de l’agent enregistré',
      },
      {
        en: 'Annual return & Beneficial Ownership compliance',
        fr: 'Déclaration annuelle et conformité BO',
      },
    ],
  },
  {
    id: 'partnership',
    name: {
      en: 'Partnership / Société',
      fr: 'Partnership / Société',
    },
    shortLabel: {
      en: 'Partnership',
      fr: 'Partnership',
    },
    bestFor: {
      en: 'Joint ventures, professional practices, and family co-investments',
      fr: 'Coentreprises, cabinets professionnels et co-investissements familiaux',
    },
    summary: {
      en: 'A contractual or limited partnership framework suited to multi-partner practices, joint projects, or asset co-ownership.',
      fr: 'Structure contractuelle ou en commandite adaptée aux cabinets d’associés, projets conjoints ou co-investissements.',
    },
    governance: {
      en: 'Governed by a tailored Partnership Agreement defining partner duties, profit shares, and admission rules.',
      fr: 'Régie par un pacte d’associés définissant responsabilités, partage des résultats et gouvernance.',
    },
    liability: {
      en: 'General partners carry joint liability; Limited Partnerships cap liability for limited partners.',
      fr: 'Responsabilité conjointe pour les associés commandités ; limitée pour les commanditaires en LP.',
    },
    taxAndReporting: {
      en: 'Pass-through or entity-level reporting depending on partnership registration and MRA elections.',
      fr: 'Fiscalité transparente ou au niveau de l’entité selon le statut et les options MRA.',
    },
    residencyRequirement: {
      en: 'Flexible partner structure depending on Limited Partnership or Société Civil/Commerciale form.',
      fr: 'Structure souple selon le choix entre Limited Partnership ou Société.',
    },
    idealUseCases: [
      {
        en: 'Advisory practices, medical partnerships, or joint ventures',
        fr: 'Cabinets de conseil, associations médicales ou coentreprises',
      },
      {
        en: 'Structured family or co-investor property and venture vehicles',
        fr: 'Véhicules familiaux ou de co-investissement structurés',
      },
    ],
    keyFilings: [
      {
        en: 'Partnership deed drafting & CBRIS registration',
        fr: 'Rédaction des statuts et enregistrement CBRIS',
      },
      {
        en: 'MRA registration & annual partner statements',
        fr: 'Immatriculation MRA et déclarations annuelles',
      },
    ],
  },
  {
    id: 'sole-trader',
    name: {
      en: 'Sole Trader (Individual Business)',
      fr: 'Entreprise Individuelle (Sole Trader)',
    },
    shortLabel: {
      en: 'Sole Trader',
      fr: 'Entreprise Individuelle',
    },
    bestFor: {
      en: 'Independent consultants, artisans, and single-founder local trades',
      fr: 'Consultants indépendants, artisans et entrepreneurs individuels',
    },
    summary: {
      en: 'The simplest Business Registration Card (BRC) route for an individual operating a trade or profession in their own name.',
      fr: 'Le format le plus direct via Business Registration Card (BRC) pour exercer une activité en nom propre à Maurice.',
    },
    governance: {
      en: 'Direct ownership and decision-making by the individual proprietor; no board or share capital required.',
      fr: 'Gestion directe par le fondateur individuel sans conseil d’administration ni capital social.',
    },
    liability: {
      en: 'Unlimited personal liability for business obligations.',
      fr: 'Responsabilité personnelle illimitée pour les engagements de l’activité.',
    },
    taxAndReporting: {
      en: 'Personal income tax filing with MRA, plus VAT registration if statutory turnover thresholds are reached.',
      fr: 'Déclaration d’impôt sur le revenu auprès de la MRA et assujettissement TVA au-delà du seuil légal.',
    },
    residencyRequirement: {
      en: 'Available to Mauritian citizens and eligible Self-Employed Occupation Permit holders.',
      fr: 'Accessible aux citoyens mauriciens et aux titulaires d’un Self-Employed Occupation Permit.',
    },
    idealUseCases: [
      {
        en: 'Independent consultants applying for a Self-Employed Occupation Permit',
        fr: 'Consultants indépendants demandant un Self-Employed Occupation Permit',
      },
      {
        en: 'Local retail, freelance, and sole-practitioner services',
        fr: 'Commerce local, activités libérales et prestations indépendantes',
      },
    ],
    keyFilings: [
      {
        en: 'Business Registration Card (BRC) via CBRIS',
        fr: 'Demande de Business Registration Card (BRC) via CBRIS',
      },
      {
        en: 'MRA Tax Account Number (TAN) & annual personal return',
        fr: 'Numéro fiscal MRA (TAN) et déclaration annuelle',
      },
    ],
  },
];
