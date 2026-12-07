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

export interface PartnerLogoSlot {
  id: string;
  slotLabel: LocalizedString;
  sector: LocalizedString;
}

export interface TestimonialSlot {
  id: string;
  slotLabel: LocalizedString;
  divisionLabel: LocalizedString;
  guidanceText: LocalizedString;
}

export const HOME_DATA = {
  hero: {
    eyebrow: {
      en: 'Mauritius · Registered Enterprise (BRN C24215048)',
      fr: 'Île Maurice · Entreprise Enregistrée (BRN C24215048)',
    },
    headline: {
      en: 'Two doors, one trusted partner.',
      fr: 'Deux portes, un partenaire de confiance.',
    },
    subheadline: {
      en: 'Shaldo Ltd connects international healthcare manufacturers with hospitals across the Indian Ocean, while guiding founders, investors, and expatriates through Mauritian corporate and residency law.',
      fr: 'Shaldo Ltd relie les fabricants médicaux internationaux aux établissements de santé de l’océan Indien, tout en accompagnant dirigeants, investisseurs et expatriés dans leurs démarches corporatives et de résidence à Maurice.',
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
        label: {
          en: "I'm a hospital buyer",
          fr: 'Je suis acheteur hospitalier',
        },
        hint: {
          en: 'Catalogue & B2B quotes',
          fr: 'Catalogue & devis B2B',
        },
        to: '/healthcare/products',
        division: 'healthcare',
      },
      {
        id: 'investor',
        label: {
          en: "I'm an investor",
          fr: 'Je suis investisseur',
        },
        hint: {
          en: 'Incorporation & compliance',
          fr: 'Constitution & conformité',
        },
        to: '/corporate',
        division: 'corporate',
      },
      {
        id: 'relocating',
        label: {
          en: "I'm relocating to Mauritius",
          fr: 'Je m’installe à Maurice',
        },
        hint: {
          en: 'Permit Pathfinder',
          fr: 'Assistant Permis',
        },
        to: '/immigration',
        division: 'corporate',
      },
    ] satisfies IntentOption[],
  },
  doors: [
    {
      id: 'healthcare',
      kicker: {
        en: 'Division 01 · Medical & Clinical Distribution',
        fr: 'Division 01 · Distribution Médicale & Clinique',
      },
      title: {
        en: 'Healthcare Supply',
        fr: 'Approvisionnement Santé',
      },
      tagline: {
        en: 'Access Health Equity',
        fr: 'Access Health Equity',
      },
      summary: {
        en: 'Dependable sourcing, temperature-controlled storage, and hospital-ready delivery of medical consumables, equipment, and laboratory diagnostics across Mauritius and the Indian Ocean.',
        fr: 'Approvisionnement fiable, stockage à température contrôlée et livraison hospitalière de consommables médicaux, équipements et réactifs de laboratoire à Maurice et dans l’océan Indien.',
      },
      highlights: [
        {
          en: 'ISO, CE & WHO-GMP certified partner manufacturers',
          fr: 'Fabricants partenaires certifiés ISO, CE et WHO-GMP',
        },
        {
          en: 'Consumables, hospital equipment & laboratory items',
          fr: 'Consommables, équipements hospitaliers & laboratoire',
        },
        {
          en: 'Public tenders, private clinics & regional logistics',
          fr: 'Appels d’offres publics, cliniques privées & logistique',
        },
      ],
      primaryCta: {
        label: {
          en: 'Explore Healthcare Supply',
          fr: 'Découvrir Shaldo Santé',
        },
        to: '/healthcare',
      },
      secondaryCta: {
        label: {
          en: 'Request a quote',
          fr: 'Demander un devis',
        },
        to: '/healthcare/products',
      },
    },
    {
      id: 'corporate',
      kicker: {
        en: 'Division 02 · Advisory, Compliance & Permits',
        fr: 'Division 02 · Conseil, Conformité & Permis',
      },
      title: {
        en: 'Corporate & Immigration',
        fr: 'Entreprise & Immigration',
      },
      summary: {
        en: 'A single Mauritian point of contact for company incorporation, statutory filings, MRA accounting, and direct EDB and Passport & Immigration Office liaison.',
        fr: 'Un interlocuteur unique à Maurice pour la constitution de sociétés, les dépôts statutaires, la comptabilité MRA et la liaison directe avec l’EDB et l’Immigration.',
      },
      highlights: [
        {
          en: 'Domestic, GBC, Authorised Companies & Partnerships',
          fr: 'Sociétés domestiques, GBC, Authorised & Partnerships',
        },
        {
          en: 'CBRIS filings, company secretary & VAT/TDS compliance',
          fr: 'Dépôts CBRIS, secrétariat juridique & TVA/TDS',
        },
        {
          en: 'Occupation, Investor, Professional & Residence Permits',
          fr: 'Permis d’occupation, investisseur, professionnel & résidence',
        },
      ],
      primaryCta: {
        label: {
          en: 'Explore Corporate Services',
          fr: 'Découvrir Shaldo Entreprise',
        },
        to: '/corporate',
      },
      secondaryCta: {
        label: {
          en: 'Find your permit',
          fr: 'Identifier votre permis',
        },
        to: '/immigration',
      },
    },
  ] satisfies HeroDoorContent[],
  valuesSection: {
    kicker: {
      en: 'Shared Governance Standard',
      fr: 'Standard de Gouvernance Partagé',
    },
    heading: {
      en: 'One Mauritius firm accountable across both regulated sectors.',
      fr: 'Une entreprise mauricienne responsable dans deux secteurs réglementés.',
    },
    intro: {
      en: 'Whether safeguarding clinical supply chains or structuring a Mauritian company, every engagement is governed by four operational commitments.',
      fr: 'Qu’il s’agisse de sécuriser une chaîne d’approvisionnement médicale ou de structurer une société mauricienne, chaque mandat repose sur quatre engagements.',
    },
    pillars: [
      {
        number: '01',
        title: { en: 'Integrity', fr: 'Intégrité' },
        body: {
          en: 'Transparent documentation, verified manufacturer origins, and statutory filings executed strictly in line with Mauritian law.',
          fr: 'Documentation transparente, traçabilité des fabricants et formalités statutaires conformes au droit mauricien.',
        },
      },
      {
        number: '02',
        title: { en: 'Reliability', fr: 'Fiabilité' },
        body: {
          en: 'Predictable lead times for hospital procurement desks and single-point coordination across EDB, CBRIS, MRA, and NLTA.',
          fr: 'Délais maîtrisés pour les achats hospitaliers et coordination unique auprès de l’EDB, CBRIS, MRA et NLTA.',
        },
      },
      {
        number: '03',
        title: { en: 'Quality', fr: 'Qualité' },
        body: {
          en: 'Standardized procurement and temperature-controlled handling paired with disciplined corporate secretarial oversight.',
          fr: 'Approvisionnement standardisé et chaîne du froid associés à un secrétariat juridique rigoureux.',
        },
      },
      {
        number: '04',
        title: { en: 'Customer Focus', fr: 'Écoute Client' },
        body: {
          en: 'Direct human access in Highlands and Wooton by telephone, email, or WhatsApp—from first enquiry through delivery or approval.',
          fr: 'Accès humain direct à Highlands et Wooton par téléphone, e-mail ou WhatsApp, du premier échange jusqu’à la livraison ou l’approbation.',
        },
      },
    ],
  },
  trustStrip: {
    kicker: {
      en: 'Verified Credentials & Mauritius Presence',
      fr: 'Références Vérifiables & Présence à Maurice',
    },
    credentials: [
      {
        label: { en: 'Business Registration', fr: 'Numéro BRN' },
        value: { en: 'BRN C24215048', fr: 'BRN C24215048' },
        detail: {
          en: 'Registered in the Republic of Mauritius',
          fr: 'Enregistrée en République de Maurice',
        },
      },
      {
        label: { en: 'Regulatory Posture', fr: 'Conformité Légale' },
        value: {
          en: 'Companies Act Compliant',
          fr: 'Conforme au Companies Act',
        },
        detail: {
          en: 'Fully compliant with the Companies Act & CBRIS obligations',
          fr: 'Pleinement conforme au Companies Act et aux obligations CBRIS',
        },
      },
      {
        label: { en: 'Healthcare Sourcing', fr: 'Normes Médicales' },
        value: { en: 'ISO · CE · WHO-GMP', fr: 'ISO · CE · WHO-GMP' },
        detail: {
          en: 'Sourced from certified international manufacturers',
          fr: 'Produits issus de fabricants internationaux certifiés',
        },
      },
      {
        label: { en: 'Mauritius Desks', fr: 'Bureaux à Maurice' },
        value: { en: 'Highlands & Wooton', fr: 'Highlands & Wooton' },
        detail: {
          en: 'Mon–Fri 8:30–16:30 · Sat 9:00–12:00',
          fr: 'Lun–Ven 8h30–16h30 · Sam 9h00–12h00',
        },
      },
    ] satisfies TrustCredential[],
    partnersHeading: {
      en: 'Institutional Clients & Manufacturing Partners',
      fr: 'Clients Institutionnels & Fabricants Partenaires',
    },
    partnerSlots: [
      {
        id: 'partner-slot-1',
        slotLabel: {
          en: 'Partner Logo Slot 01',
          fr: 'Emplacement Logo Partenaire 01',
        },
        sector: {
          en: 'Healthcare Facility / Hospital',
          fr: 'Établissement de Santé / Hôpital',
        },
      },
      {
        id: 'partner-slot-2',
        slotLabel: {
          en: 'Partner Logo Slot 02',
          fr: 'Emplacement Logo Partenaire 02',
        },
        sector: {
          en: 'ISO / CE Medical Manufacturer',
          fr: 'Fabricant Médical ISO / CE',
        },
      },
      {
        id: 'partner-slot-3',
        slotLabel: {
          en: 'Partner Logo Slot 03',
          fr: 'Emplacement Logo Partenaire 03',
        },
        sector: {
          en: 'Corporate / GBC Client',
          fr: 'Client Corporate / GBC',
        },
      },
      {
        id: 'partner-slot-4',
        slotLabel: {
          en: 'Partner Logo Slot 04',
          fr: 'Emplacement Logo Partenaire 04',
        },
        sector: {
          en: 'Regional Diagnostic Lab',
          fr: 'Laboratoire Régional',
        },
      },
    ] satisfies PartnerLogoSlot[],
    testimonialsHeading: {
      en: 'Client Endorsements (Awaiting Approved Copy)',
      fr: 'Témoignages Clients (En attente de validation)',
    },
    testimonialSlots: [
      {
        id: 'testimonial-healthcare',
        slotLabel: {
          en: 'Healthcare Client Testimonial Placeholder',
          fr: 'Emplacement Témoignage Client Santé',
        },
        divisionLabel: {
          en: 'Shaldo Healthcare · Procurement Desk',
          fr: 'Shaldo Santé · Achats Hospitaliers',
        },
        guidanceText: {
          en: 'Reserved for an approved, attributed quote from a Mauritius hospital, clinic, or laboratory procurement lead.',
          fr: 'Réservé à un témoignage validé et attribué d’un responsable achats d’hôpital, clinique ou laboratoire à Maurice.',
        },
      },
      {
        id: 'testimonial-corporate',
        slotLabel: {
          en: 'Corporate & Permits Testimonial Placeholder',
          fr: 'Emplacement Témoignage Entreprise & Permis',
        },
        divisionLabel: {
          en: 'Shaldo Corporate · Advisory Desk',
          fr: 'Shaldo Entreprise · Conseil & Permis',
        },
        guidanceText: {
          en: 'Reserved for an approved, attributed endorsement from an incorporated company director or Occupation Permit holder.',
          fr: 'Réservé à un témoignage validé d’un dirigeant de société constituée ou d’un titulaire d’Occupation Permit.',
        },
      },
    ] satisfies TestimonialSlot[],
  },
};
