import type { LocalizedString } from './home';

export interface PermitCategoryOverview {
  id: string;
  group: 'occupation' | 'residence' | 'relocation';
  title: LocalizedString;
  authority: LocalizedString;
  summary: LocalizedString;
  highlights: LocalizedString[];
}

export const PERMIT_CATEGORIES: PermitCategoryOverview[] = [
  {
    id: 'op-investor',
    group: 'occupation',
    title: {
      en: 'Occupation Permit — Investor',
      fr: 'Occupation Permit — Investisseur',
    },
    authority: {
      en: 'EDB & Passport & Immigration Office',
      fr: 'EDB & Bureau de l’Immigration',
    },
    summary: {
      en: 'For foreign entrepreneurs and shareholders establishing or acquiring a Mauritian company with active business turnover targets.',
      fr: 'Pour entrepreneurs et actionnaires étrangers créant ou reprenant une société à Maurice avec objectifs d’activité.',
    },
    highlights: [
      {
        en: 'Combined work and residence authorisation',
        fr: 'Autorisation combinée de travail et de résidence',
      },
      {
        en: 'Direct coordination between company setup and EDB filing',
        fr: 'Coordination directe entre création de société et dossier EDB',
      },
    ],
  },
  {
    id: 'op-professional',
    group: 'occupation',
    title: {
      en: 'Occupation Permit — Professional & Staff',
      fr: 'Occupation Permit — Professionnel & Salariés',
    },
    authority: {
      en: 'EDB & Ministry / Immigration',
      fr: 'EDB & Ministère / Immigration',
    },
    summary: {
      en: 'For qualified expatriate specialists and corporate staff recruited by an employer registered in Mauritius.',
      fr: 'Pour cadres et spécialistes expatriés recrutés par un employeur enregistré à Maurice.',
    },
    highlights: [
      {
        en: 'Covers executive, technical, and specialist staff onboarding',
        fr: 'Couvre l’intégration de cadres, profils techniques et spécialistes',
      },
      {
        en: 'Contract alignment, qualification verification, and work permit liaison',
        fr: 'Alignement contractuel, vérification des diplômes et suivi permis',
      },
    ],
  },
  {
    id: 'op-self-employed',
    group: 'occupation',
    title: {
      en: 'Occupation Permit — Self-Employed',
      fr: 'Occupation Permit — Travailleur Indépendant',
    },
    authority: {
      en: 'EDB & Passport & Immigration Office',
      fr: 'EDB & Bureau de l’Immigration',
    },
    summary: {
      en: 'For independent consultants and service professionals operating a one-person practice in Mauritius.',
      fr: 'Pour consultants indépendants et prestataires de services exerçant en nom propre à Maurice.',
    },
    highlights: [
      {
        en: 'Business plan, client letters of intent, and BRC setup',
        fr: 'Plan d’affaires, lettres d’intention clients et enregistrement BRC',
      },
      {
        en: 'MRA tax registration and annual compliance support',
        fr: 'Immatriculation fiscale MRA et suivi annuel',
      },
    ],
  },
  {
    id: 'rp-retired',
    group: 'residence',
    title: {
      en: 'Residence Permit — Retired Non-Citizen',
      fr: 'Permis de Résidence — Retraité Non-Citoyen',
    },
    authority: {
      en: 'EDB & Passport & Immigration Office',
      fr: 'EDB & Bureau de l’Immigration',
    },
    summary: {
      en: 'For non-citizens aged 50 and above wishing to reside in Mauritius with qualifying overseas funds transfers.',
      fr: 'Pour les non-citoyens âgés de 50 ans et plus souhaitant résider à Maurice avec transferts de fonds depuis l’étranger.',
    },
    highlights: [
      {
        en: 'Long-term residence pathway without local employment',
        fr: 'Voie de résidence longue durée sans emploi salarié local',
      },
      {
        en: 'Local bank account guidance and dependent spouse inclusion',
        fr: 'Accompagnement ouverture de compte bancaire et rattachement du conjoint',
      },
    ],
  },
  {
    id: 'rp-dependent',
    group: 'residence',
    title: {
      en: 'Residence Permit — Dependent',
      fr: 'Permis de Résidence — Dépendant Familial',
    },
    authority: {
      en: 'Passport & Immigration Office',
      fr: 'Bureau de l’Immigration',
    },
    summary: {
      en: 'For spouses, partners, and eligible children or parents accompanying an Occupation or Residence Permit holder.',
      fr: 'Pour conjoints et enfants ou parents éligibles accompagnant un titulaire de permis d’occupation ou de résidence.',
    },
    highlights: [
      {
        en: 'Civil status apostille & legalisation checklist',
        fr: 'Vérification des actes d’état civil, apostilles et légalisations',
      },
      {
        en: 'Synchronized submission with the principal permit dossier',
        fr: 'Dépôt synchronisé avec le dossier du demandeur principal',
      },
    ],
  },
  {
    id: 'rp-permanent',
    group: 'relocation',
    title: {
      en: 'Permanent Residence, Visas & Relocation Assistance',
      fr: 'Résidence Permanente, Visas & Aide à l’Installation',
    },
    authority: {
      en: 'EDB & Passport & Immigration Office',
      fr: 'EDB & Bureau de l’Immigration',
    },
    summary: {
      en: 'Permanent Residence Permits alongside business visas, entry approvals, medical clearance coordination, and work/occupation permit renewals.',
      fr: 'Permis de résidence permanente, visas d’affaires, autorisations d’entrée, coordination des bilans médicaux et renouvellements de permis.',
    },
    highlights: [
      {
        en: 'Business visas, entry approvals & medical clearance coordination',
        fr: 'Visas d’affaires, autorisations d’entrée & bilans médicaux',
      },
      {
        en: 'Work/Occupation Permit renewals & Permanent Residence filings',
        fr: 'Renouvellements de permis & dossiers de résidence permanente',
      },
    ],
  },
];

export const PATHFINDER_COPY = {
  eyebrow: {
    en: 'Interactive Eligibility & Document Guide',
    fr: 'Guide Interactif d’Éligibilité & Pièces',
  },
  title: {
    en: 'Mauritius Permit Pathfinder',
    fr: 'Assistant Permis Île Maurice',
  },
  subtitle: {
    en: 'Answer five quick questions to see your likely permit pathway, indicative document checklist, and EDB / Immigration liaison steps.',
    fr: 'Répondez à cinq questions simples pour identifier le permis adapté, la liste indicative des pièces et les étapes auprès de l’EDB et de l’Immigration.',
  },
  disclaimer: {
    en: 'Indicative guidance only — not legal advice. Final eligibility and statutory thresholds are determined by the Economic Development Board (EDB) and the Passport & Immigration Office of Mauritius.',
    fr: 'Orientation indicative uniquement — ne constitue pas un avis juridique. L’éligibilité finale et les seuils légaux relèvent de l’Economic Development Board (EDB) et du Bureau de l’Immigration de Maurice.',
  },
  steps: {
    profile: {
      title: {
        en: 'What is your primary reason for relocating or working in Mauritius?',
        fr: 'Quel est votre objectif principal à Maurice ?',
      },
      options: [
        {
          value: 'investor',
          label: { en: 'Invest & run a company', fr: 'Investir & diriger une société' },
          detail: {
            en: 'Launch or acquire equity in a Mauritius-registered company.',
            fr: 'Créer ou détenir des parts dans une société mauricienne.',
          },
        },
        {
          value: 'professional',
          label: { en: 'Employment with a Mauritius company', fr: 'Emploi salarié à Maurice' },
          detail: {
            en: 'Take up a salaried executive, specialist, or staff role.',
            fr: 'Occuper un poste salarié de direction, d’expert ou de personnel.',
          },
        },
        {
          value: 'self-employed',
          label: { en: 'Independent consulting or solo practice', fr: 'Activité indépendante / consultant' },
          detail: {
            en: 'Work on your own account as an independent professional.',
            fr: 'Exercer en nom propre comme consultant ou prestataire indépendant.',
          },
        },
        {
          value: 'retiree',
          label: { en: 'Retire in Mauritius (50+)', fr: 'Retraite à Maurice (50 ans et +)' },
          detail: {
            en: 'Reside long term without taking local salaried employment.',
            fr: 'Résider à long terme sans activité salariée locale.',
          },
        },
        {
          value: 'family',
          label: { en: 'Join a spouse or family permit holder', fr: 'Rejoindre un conjoint ou parent titulaire' },
          detail: {
            en: 'Apply as a dependent spouse, partner, child, or parent.',
            fr: 'Demander un rattachement en tant que conjoint, enfant ou parent.',
          },
        },
      ],
    },
    arrangement: {
      title: {
        en: 'Which operational arrangement matches your situation?',
        fr: 'Quelle situation décrit le mieux votre projet ?',
      },
      options: [
        {
          value: 'new-entity',
          label: { en: 'Incorporating a new Mauritius entity', fr: 'Création d’une nouvelle société à Maurice' },
          detail: {
            en: 'Company formation and permit application need to run together.',
            fr: 'Constitution de société et demande de permis menées conjointement.',
          },
        },
        {
          value: 'existing-employer',
          label: { en: 'Sponsored by an existing Mauritius entity', fr: 'Parrainé par une entreprise existante' },
          detail: {
            en: 'An employer or sponsor in Mauritius is already incorporated.',
            fr: 'Un employeur ou parrain mauricien est déjà constitué.',
          },
        },
        {
          value: 'solo-or-personal',
          label: { en: 'Personal / solo registration', fr: 'Démarche individuelle / personnelle' },
          detail: {
            en: 'Applying directly as an individual, retiree, or family member.',
            fr: 'Dossier individuel, retraité ou membre de famille.',
          },
        },
      ],
    },
    horizon: {
      title: {
        en: 'What is your intended stay horizon in Mauritius?',
        fr: 'Quelle durée de séjour envisagez-vous à Maurice ?',
      },
      options: [
        {
          value: 'short-term',
          label: { en: 'Short-term assignment (under 1 year)', fr: 'Mission courte (moins d’un an)' },
          detail: {
            en: 'Project deployment, short work assignment, or exploratory visit.',
            fr: 'Mission ponctuelle, détachement court ou séjour exploratoire.',
          },
        },
        {
          value: 'medium-term',
          label: { en: 'Multi-year residency (3 to 10 years)', fr: 'Résidence pluriannuelle (3 à 10 ans)' },
          detail: {
            en: 'Standard Occupation or Residence Permit horizon.',
            fr: 'Horizon classique d’Occupation Permit ou de Permis de Résidence.',
          },
        },
        {
          value: 'permanent-upgrade',
          label: { en: 'Long-term / Permanent Residence transition', fr: 'Transition vers la Résidence Permanente' },
          detail: {
            en: 'Existing permit holder or investor evaluating permanent residency.',
            fr: 'Titulaire actuel ou investisseur envisageant la résidence permanente.',
          },
        },
      ],
    },
    dependents: {
      title: {
        en: 'Are family members or corporate staff relocating with you?',
        fr: 'Des proches ou collaborateurs vous accompagnent-ils ?',
      },
      options: [
        {
          value: 'applicant-only',
          label: { en: 'Applicant only', fr: 'Demandeur uniquement' },
          detail: {
            en: 'Single application dossier with no dependent add-ons.',
            fr: 'Dossier individuel sans demande de rattachement.',
          },
        },
        {
          value: 'with-dependents',
          label: { en: 'With spouse and/or children', fr: 'Avec conjoint et/ou enfants' },
          detail: {
            en: 'Coordinate dependent residence permits alongside principal filing.',
            fr: 'Coordination des permis dépendants avec le dossier principal.',
          },
        },
        {
          value: 'with-staff',
          label: { en: 'Multiple corporate staff / team permits', fr: 'Plusieurs salariés / permis d’équipe' },
          detail: {
            en: 'Batch facilitation for directors and specialist staff.',
            fr: 'Facilitation groupée pour dirigeants et collaborateurs.',
          },
        },
      ],
    },
    readiness: {
      title: {
        en: 'How ready are your supporting documents and local setup?',
        fr: 'Quel est l’état de préparation de votre dossier ?',
      },
      options: [
        {
          value: 'exploratory',
          label: { en: 'Early planning — need checklist & structure', fr: 'Phase exploratoire — besoin de cadrage' },
          detail: {
            en: 'Confirm feasibility, timeline, and document requirements first.',
            fr: 'Valider la faisabilité, les délais et les pièces requises.',
          },
        },
        {
          value: 'ready-to-file',
          label: { en: 'Ready to begin preparation & EDB liaison', fr: 'Prêt à lancer la préparation & liaison EDB' },
          detail: {
            en: 'Passport, CVs, and core corporate/personal records are available.',
            fr: 'Passeport, CV et justificatifs principaux disponibles.',
          },
        },
      ],
    },
  },
};
