import type { LocalizedString } from './home';

/**
 * Source: Shaldo Ltd "Corporate & Immigration Services" flyer (PDF).
 * Wording follows the flyer exactly; French is a faithful translation of the
 * same text and adds nothing.
 */

export interface ServiceItem {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
}

export const CORPORATE_INTRO = {
  headline: {
    en: 'Corporate & Immigration Services',
    fr: 'Services Corporate & Immigration',
  },
  summary: {
    en: 'End-to-end business registration, statutory compliance, and expatriate permit facilitation in Mauritius.',
    fr: 'Enregistrement d’entreprise de bout en bout, conformité statutaire et facilitation des permis pour expatriés à Maurice.',
  },
  partner: {
    en: 'Your Trusted Corporate Services Partner',
    fr: 'Votre partenaire de confiance en services aux entreprises',
  },
  cta: { en: 'Book your consultation today', fr: 'Réservez votre consultation dès aujourd’hui' },
} as const;

export const CORPORATE_SECTION = {
  title: {
    en: 'Corporate & Business Services (CBRIS & More)',
    fr: 'Services aux entreprises (CBRIS & plus)',
  },
  intro: {
    en: 'Seamless corporate setup, statutory administration, and ongoing compliance support in Mauritius:',
    fr: 'Création d’entreprise fluide, administration statutaire et accompagnement continu en conformité à Maurice :',
  },
} as const;

export const RESIDENCY_SECTION = {
  title: {
    en: 'Residency, Work Permits & EDB Liaison Services',
    fr: 'Résidence, permis de travail & liaison avec l’EDB',
  },
  intro: {
    en: 'Dedicated advisory and regulatory liaison for foreign investors, expatriate professionals, and families relocating to Mauritius:',
    fr: 'Conseil dédié et liaison réglementaire pour les investisseurs étrangers, les professionnels expatriés et les familles s’installant à Maurice :',
  },
} as const;

export const CORPORATE_SERVICES: ServiceItem[] = [
  {
    id: 'incorporation',
    title: { en: 'Company Incorporation & Registration', fr: 'Constitution & immatriculation de sociétés' },
    description: {
      en: 'Full setup of Domestic Companies, GBCs, Authorised Companies, Partnerships, and Sole Traders.',
      fr: 'Création complète de sociétés domestiques, de GBC, de sociétés autorisées (Authorised Companies), de partenariats et d’entreprises individuelles.',
    },
  },
  {
    id: 'administration',
    title: { en: 'Directors & Shareholders Administration', fr: 'Administration des dirigeants & actionnaires' },
    description: {
      en: 'Appointment, resignation, or change of directors/shareholders, share allotments, and share transfers.',
      fr: 'Nomination, démission ou changement d’administrateurs/actionnaires, attributions et transferts d’actions.',
    },
  },
  {
    id: 'filings',
    title: { en: 'Statutory Filings & Annual Returns', fr: 'Dépôts statutaires & déclarations annuelles' },
    description: {
      en: 'Preparation and submission of annual returns, financial statements, and statutory registers.',
      fr: 'Préparation et dépôt des déclarations annuelles, des états financiers et des registres statutaires.',
    },
  },
  {
    id: 'restructuring',
    title: { en: 'Corporate Restructuring & Amendments', fr: 'Restructuration & modifications' },
    description: {
      en: 'Change of company name, registered office address, business nature, constitution, and share capital.',
      fr: 'Changement de dénomination, d’adresse du siège social, de nature d’activité, de constitution et de capital social.',
    },
  },
  {
    id: 'secretary',
    title: { en: 'Company Secretary & Compliance', fr: 'Secrétariat de société & conformité' },
    description: {
      en: 'Board resolutions, minutes, Beneficial Ownership (BO) filings, and Business Registration Card (BRC) updates.',
      fr: 'Résolutions du conseil, procès-verbaux, déclarations de bénéficiaires effectifs (BO) et mises à jour de la Business Registration Card (BRC).',
    },
  },
  {
    id: 'cbris',
    title: { en: 'Complete CBRIS Portal Management', fr: 'Gestion complète du portail CBRIS' },
    description: {
      en: 'Licences, certificates of current standing, strike-off/winding-up filings, and all other CBRD/CBRIS services.',
      fr: 'Licences, certificats de situation régulière, dépôts de radiation/liquidation et tous les autres services CBRD/CBRIS.',
    },
  },
  {
    id: 'accounting',
    title: { en: 'Accounting Services', fr: 'Services comptables' },
    description: {
      en: 'Bookkeeping, financial statement preparation, VAT/TDS returns, and MRA tax compliance support.',
      fr: 'Tenue de comptabilité, préparation des états financiers, déclarations TVA/TDS et accompagnement en conformité fiscale MRA.',
    },
  },
  {
    id: 'vehicle',
    title: { en: 'Vehicle Transfer & Registration', fr: 'Transfert & immatriculation de véhicules' },
    description: {
      en: 'Complete NLTA ownership transfer, deed of sale processing, and motor vehicle registration formalities.',
      fr: 'Transfert complet de propriété NLTA, traitement de l’acte de vente et formalités d’immatriculation des véhicules à moteur.',
    },
  },
];

export const RESIDENCY_SERVICES: ServiceItem[] = [
  {
    id: 'work-permits',
    title: { en: 'Work Permits & Occupation Permits (OP)', fr: 'Permis de travail & Occupation Permits (OP)' },
    description: {
      en: 'End-to-end application management for Investors, Professionals, Self-Employed, and expatriate staff.',
      fr: 'Gestion complète des demandes pour les investisseurs, les professionnels, les travailleurs indépendants et le personnel expatrié.',
    },
  },
  {
    id: 'edb-liaison',
    title: { en: 'Direct EDB Liaison & Representation', fr: 'Liaison & représentation directes auprès de l’EDB' },
    description: {
      en: 'Dedicated coordination and follow-up with the Economic Development Board (EDB) and Passport & Immigration Office.',
      fr: 'Coordination et suivi dédiés auprès de l’Economic Development Board (EDB) et du Passport & Immigration Office.',
    },
  },
  {
    id: 'residence-permits',
    title: { en: 'Residence Permits', fr: 'Permis de résidence' },
    description: {
      en: 'Retired Non-Citizen Residence Permits, Dependent Permits (spouse, children, parents), and Permanent Residence Permits.',
      fr: 'Permis de résidence pour non-citoyens retraités, permis pour personnes à charge (conjoint, enfants, parents) et permis de résidence permanente.',
    },
  },
  {
    id: 'visa-relocation',
    title: { en: 'Visa & Relocation Assistance', fr: 'Assistance visa & installation' },
    description: {
      en: 'Business visas, entry approvals, medical clearance coordination, and work/occupation permit renewals.',
      fr: 'Visas d’affaires, autorisations d’entrée, coordination des visites médicales et renouvellements de permis de travail/d’occupation.',
    },
  },
];

export const COMPANY_STRUCTURES: LocalizedString[] = [
  { en: 'Domestic Companies', fr: 'Sociétés domestiques' },
  { en: 'GBCs', fr: 'GBC' },
  { en: 'Authorised Companies', fr: 'Sociétés autorisées (Authorised Companies)' },
  { en: 'Partnerships', fr: 'Partenariats' },
  { en: 'Sole Traders', fr: 'Entreprises individuelles' },
];

export const CORPORATE_BENEFITS: {
  number: string;
  title: LocalizedString;
  body: LocalizedString;
}[] = [
  {
    number: '01',
    title: { en: 'Fast Turnaround', fr: 'Délais rapides' },
    body: {
      en: 'Streamlined document preparation and prompt submission across CBRIS & EDB portals.',
      fr: 'Préparation rationalisée des documents et dépôt rapide sur les portails CBRIS et EDB.',
    },
  },
  {
    number: '02',
    title: { en: '100% Compliant', fr: '100 % conforme' },
    body: {
      en: 'Strict adherence to the Mauritius Companies Act and statutory regulatory frameworks.',
      fr: 'Respect strict du Companies Act mauricien et des cadres réglementaires statutaires.',
    },
  },
  {
    number: '03',
    title: { en: 'End-to-End Support', fr: 'Accompagnement de bout en bout' },
    body: {
      en: 'Single point of contact from company incorporation to work and residence permits.',
      fr: 'Interlocuteur unique, de la constitution de la société aux permis de travail et de résidence.',
    },
  },
];

/** Permit Pathfinder: maps "who is applying" to the flyer's service wording. */
export interface PermitChoice {
  id: string;
  label: LocalizedString;
  serviceId: 'work-permits' | 'residence-permits' | 'visa-relocation';
}

export const PERMIT_CHOICES: PermitChoice[] = [
  { id: 'investor', label: { en: 'Investor', fr: 'Investisseur' }, serviceId: 'work-permits' },
  { id: 'professional', label: { en: 'Professional', fr: 'Professionnel' }, serviceId: 'work-permits' },
  { id: 'self-employed', label: { en: 'Self-Employed', fr: 'Travailleur indépendant' }, serviceId: 'work-permits' },
  { id: 'staff', label: { en: 'Expatriate staff', fr: 'Personnel expatrié' }, serviceId: 'work-permits' },
  { id: 'retired', label: { en: 'Retired Non-Citizen', fr: 'Non-citoyen retraité' }, serviceId: 'residence-permits' },
  { id: 'dependent', label: { en: 'Dependent (spouse, children, parents)', fr: 'Personne à charge (conjoint, enfants, parents)' }, serviceId: 'residence-permits' },
  { id: 'permanent', label: { en: 'Permanent Residence', fr: 'Résidence permanente' }, serviceId: 'residence-permits' },
  { id: 'visa', label: { en: 'Visa or relocation', fr: 'Visa ou installation' }, serviceId: 'visa-relocation' },
];
