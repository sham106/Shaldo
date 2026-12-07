export type LocalizedString = {
  en: string;
  fr: string;
};

export interface HeroDoorContent {
  id: 'healthcare' | 'corporate';
  kicker: LocalizedString;
  title: LocalizedString;
  tagline?: LocalizedString;
  summary: LocalizedString;
  highlights: LocalizedString[];
  primaryCta: {
    label: LocalizedString;
    to: string;
  };
  secondaryCta: {
    label: LocalizedString;
    to: string;
  };
}

export interface IntentOption {
  id: string;
  label: LocalizedString;
  hint: LocalizedString;
  to: string;
  division: 'healthcare' | 'corporate';
}

export interface TrustCredential {
  label: LocalizedString;
  value: LocalizedString;
  detail: LocalizedString;
}

/**
 * Source: Shaldo Ltd Company Profile and Corporate & Immigration flyer.
 * Wording follows the documents; French is a faithful translation.
 */
export const HOME_DATA = {
  hero: {
    eyebrow: {
      en: 'Mauritius · BRN C24215048',
      fr: 'Île Maurice · BRN C24215048',
    },
    headline: {
      en: 'Two doors, one trusted partner.',
      fr: 'Deux portes, un partenaire de confiance.',
    },
    subheadline: {
      en: 'Founded in Mauritius, Shaldo Ltd is a trusted supplier and distributor of medical and healthcare products. End-to-end business registration, statutory compliance, and expatriate permit facilitation in Mauritius.',
      fr: 'Fondée à Maurice, Shaldo Ltd est un fournisseur et distributeur de confiance de produits médicaux et de santé. Enregistrement d’entreprise de bout en bout, conformité statutaire et facilitation des permis pour expatriés à Maurice.',
    },
  },
  intentSwitcher: {
    prompt: {
      en: 'Direct route by intent',
      fr: 'Accès direct selon votre besoin',
    },
    options: [
      {
        id: 'hospital-buyer',
        label: { en: "I'm a hospital buyer", fr: 'Je suis acheteur hospitalier' },
        hint: { en: 'Products & quotes', fr: 'Produits & devis' },
        to: '/healthcare/products',
        division: 'healthcare',
      },
      {
        id: 'investor',
        label: { en: "I'm an investor", fr: 'Je suis investisseur' },
        hint: { en: 'Company registration', fr: 'Immatriculation de société' },
        to: '/corporate',
        division: 'corporate',
      },
      {
        id: 'relocating',
        label: { en: "I'm relocating to Mauritius", fr: 'Je m’installe à Maurice' },
        hint: { en: 'Permits & residence', fr: 'Permis & résidence' },
        to: '/immigration',
        division: 'corporate',
      },
    ] satisfies IntentOption[],
  },
  doors: [
    {
      id: 'healthcare',
      kicker: { en: 'Shaldo Healthcare', fr: 'Shaldo Santé' },
      title: { en: 'Healthcare Supply', fr: 'Approvisionnement santé' },
      tagline: { en: 'Access Health Equity', fr: 'Access Health Equity' },
      summary: {
        en: 'We bridge the gap between innovation and accessibility, ensuring reliable access to quality healthcare solutions.',
        fr: 'Nous comblons le fossé entre innovation et accessibilité, afin de garantir un accès fiable à des solutions de santé de qualité.',
      },
      highlights: [
        {
          en: 'Reputable international manufacturers (ISO, CE, WHO-GMP)',
          fr: 'Fabricants internationaux réputés (ISO, CE, WHO-GMP)',
        },
        {
          en: 'Medical consumables, hospital equipment & laboratory items',
          fr: 'Consommables médicaux, équipements hospitaliers & articles de laboratoire',
        },
        {
          en: 'Public and private hospitals, clinics, and providers',
          fr: 'Hôpitaux, cliniques et prestataires publics et privés',
        },
      ],
      primaryCta: {
        label: { en: 'Explore Healthcare Supply', fr: 'Découvrir Shaldo Santé' },
        to: '/healthcare',
      },
      secondaryCta: {
        label: { en: 'Request a quote', fr: 'Demander un devis' },
        to: '/healthcare/products',
      },
    },
    {
      id: 'corporate',
      kicker: {
        en: 'Corporate & Immigration Services',
        fr: 'Services Corporate & Immigration',
      },
      title: { en: 'Corporate & Immigration', fr: 'Corporate & Immigration' },
      summary: {
        en: 'End-to-end business registration, statutory compliance, and expatriate permit facilitation in Mauritius.',
        fr: 'Enregistrement d’entreprise de bout en bout, conformité statutaire et facilitation des permis pour expatriés à Maurice.',
      },
      highlights: [
        {
          en: 'Domestic Companies, GBCs, Authorised Companies, Partnerships & Sole Traders',
          fr: 'Sociétés domestiques, GBC, sociétés autorisées, partenariats & entreprises individuelles',
        },
        {
          en: 'Complete CBRIS Portal Management & Company Secretary',
          fr: 'Gestion complète du portail CBRIS & secrétariat de société',
        },
        {
          en: 'Work Permits, Occupation Permits & Residence Permits',
          fr: 'Permis de travail, Occupation Permits & permis de résidence',
        },
      ],
      primaryCta: {
        label: { en: 'Explore Corporate Services', fr: 'Découvrir les services Corporate' },
        to: '/corporate',
      },
      secondaryCta: {
        label: { en: 'Find your permit', fr: 'Trouver mon permis' },
        to: '/immigration',
      },
    },
  ] satisfies HeroDoorContent[],
  valuesSection: {
    kicker: { en: 'Who We Are', fr: 'Qui sommes-nous' },
    heading: { en: 'Our Core Values', fr: 'Nos valeurs fondamentales' },
    intro: {
      en: 'Mission: Deliver quality, affordable medical products and dependable supply chain solutions.',
      fr: 'Mission : Fournir des produits médicaux de qualité et abordables ainsi que des solutions de chaîne d’approvisionnement fiables.',
    },
    pillars: [
      {
        number: '01',
        title: { en: 'Integrity', fr: 'Intégrité' },
        body: {
          en: 'Upholding ethical business practices in all our interactions.',
          fr: 'Respecter des pratiques commerciales éthiques dans toutes nos interactions.',
        },
      },
      {
        number: '02',
        title: { en: 'Reliability', fr: 'Fiabilité' },
        body: {
          en: 'Providing a dependable and consistent supply chain.',
          fr: 'Offrir une chaîne d’approvisionnement fiable et constante.',
        },
      },
      {
        number: '03',
        title: { en: 'Quality', fr: 'Qualité' },
        body: {
          en: 'Committing to the highest global standards.',
          fr: 'S’engager à respecter les normes mondiales les plus exigeantes.',
        },
      },
      {
        number: '04',
        title: { en: 'Customer Focus', fr: 'Orientation client' },
        body: {
          en: 'Putting client and patient needs first.',
          fr: 'Placer les besoins des clients et des patients en premier.',
        },
      },
    ],
  },
  trustStrip: {
    kicker: { en: 'At a glance', fr: 'En un coup d’œil' },
    credentials: [
      {
        label: { en: 'Business Registration', fr: 'Immatriculation' },
        value: { en: 'BRN C24215048', fr: 'BRN C24215048' },
        detail: { en: 'Shaldo Ltd, Mauritius', fr: 'Shaldo Ltd, Maurice' },
      },
      {
        label: { en: 'Corporate Services', fr: 'Services Corporate' },
        value: { en: '100% Compliant', fr: '100 % conforme' },
        detail: {
          en: 'Strict adherence to the Mauritius Companies Act and statutory regulatory frameworks.',
          fr: 'Respect strict du Companies Act mauricien et des cadres réglementaires statutaires.',
        },
      },
      {
        label: { en: 'Healthcare', fr: 'Santé' },
        value: { en: 'ISO · CE · WHO-GMP', fr: 'ISO · CE · WHO-GMP' },
        detail: {
          en: 'Global standards followed by our manufacturers.',
          fr: 'Normes mondiales respectées par nos fabricants.',
        },
      },
      {
        label: { en: 'Office hours', fr: 'Horaires' },
        value: { en: 'Mon–Fri · Sat', fr: 'Lun–Ven · Sam' },
        detail: {
          en: 'Mon–Fri: 8:30 AM – 4:30 PM | Sat: 9:00 AM – 12:00 PM',
          fr: 'Lun–Ven : 8h30 – 16h30 | Sam : 9h00 – 12h00',
        },
      },
    ] satisfies TrustCredential[],
  },
};
