import type { LocalizedString } from '../data/home';

export type PermitProfile =
  | 'investor'
  | 'professional'
  | 'self-employed'
  | 'retiree'
  | 'family';

export type OperationalArrangement =
  | 'new-entity'
  | 'existing-employer'
  | 'solo-or-personal';

export type StayHorizon =
  | 'short-term'
  | 'medium-term'
  | 'permanent-upgrade';

export type DependentScope =
  | 'applicant-only'
  | 'with-dependents'
  | 'with-staff';

export type ReadinessLevel = 'exploratory' | 'ready-to-file';

export interface PathfinderInput {
  profile: PermitProfile;
  arrangement: OperationalArrangement;
  horizon: StayHorizon;
  dependents: DependentScope;
  readiness: ReadinessLevel;
}

export type RecommendedPermitCode =
  | 'OP_INVESTOR'
  | 'OP_PROFESSIONAL'
  | 'OP_SELF_EMPLOYED'
  | 'RP_RETIRED'
  | 'RP_DEPENDENT'
  | 'PRP_PATHWAY'
  | 'WORK_PERMIT_SHORT';

export interface PathfinderResult {
  permitCode: RecommendedPermitCode;
  permitTitle: LocalizedString;
  authorityRoute: LocalizedString;
  summary: LocalizedString;
  needsCompanyIncorporation: boolean;
  includesDependentCoordination: boolean;
  includesStaffFacilitation: boolean;
  documentChecklist: LocalizedString[];
  nextSteps: LocalizedString[];
}

export function evaluatePermitPathway(
  input: PathfinderInput
): PathfinderResult {
  const includesDependentCoordination =
    input.dependents === 'with-dependents' || input.profile === 'family';
  const includesStaffFacilitation = input.dependents === 'with-staff';
  const needsCompanyIncorporation =
    input.arrangement === 'new-entity' &&
    (input.profile === 'investor' || input.profile === 'professional');

  // Long-term permanent residence upgrade assessment
  if (
    input.horizon === 'permanent-upgrade' &&
    input.profile !== 'family'
  ) {
    return {
      permitCode: 'PRP_PATHWAY',
      permitTitle: {
        en: 'Permanent Residence Permit (Eligibility Review)',
        fr: 'Permis de Résidence Permanente (Étude d’Éligibilité)',
      },
      authorityRoute: {
        en: 'Economic Development Board (EDB) & Passport & Immigration Office',
        fr: 'Economic Development Board (EDB) & Bureau de l’Immigration',
      },
      summary: {
        en: 'Targeted for established Occupation or Retired permit holders and qualifying investors seeking long-term permanent residency status in Mauritius.',
        fr: 'Destiné aux titulaires établis d’un Occupation ou Retired Permit et investisseurs éligibles souhaitant accéder à la résidence permanente.',
      },
      needsCompanyIncorporation,
      includesDependentCoordination,
      includesStaffFacilitation,
      documentChecklist: [
        {
          en: 'Valid passport & current Occupation or Residence Permit copy',
          fr: 'Passeport en cours de validité & copie du permis actuel',
        },
        {
          en: 'Audited financial statements / MRA tax compliance proof',
          fr: 'États financiers audités / attestation de conformité fiscale MRA',
        },
        {
          en: 'Bank statements showing qualifying fund transfers or turnover',
          fr: 'Relevés bancaires attestant des transferts ou du chiffre d’affaires requis',
        },
        {
          en: 'Updated medical certificate & morality/police clearance certificate',
          fr: 'Certificat médical récent & extrait de casier judiciaire',
        },
      ],
      nextSteps: [
        {
          en: 'Audit prior permit tenure, MRA tax filings, and turnover/transfer thresholds with Shaldo Corporate.',
          fr: 'Vérifier l’historique de permis, les dépôts MRA et les seuils légaux avec Shaldo Corporate.',
        },
        {
          en: 'Assemble apostilled civil status documents if spouse or dependents are included.',
          fr: 'Rassembler les actes d’état civil apostillés si des proches sont rattachés.',
        },
        {
          en: 'Lodge dossier via EDB and coordinate Passport & Immigration Office verification.',
          fr: 'Déposer le dossier via l’EDB et assurer le suivi auprès de l’Immigration.',
        },
      ],
    };
  }

  // Short-term work assignment (< 1 year)
  if (
    input.horizon === 'short-term' &&
    input.profile === 'professional'
  ) {
    return {
      permitCode: 'WORK_PERMIT_SHORT',
      permitTitle: {
        en: 'Work Permit / Short-Term Occupation Facilitation',
        fr: 'Permis de Travail / Détachement Courte Durée',
      },
      authorityRoute: {
        en: 'Passport & Immigration Office & Ministry Liaison',
        fr: 'Bureau de l’Immigration & Ministère compétent',
      },
      summary: {
        en: 'Suited to short-term specialist deployments sponsored by a Mauritius-registered company.',
        fr: 'Adapté aux missions spécialisées de courte durée parrainées par une société enregistrée à Maurice.',
      },
      needsCompanyIncorporation,
      includesDependentCoordination,
      includesStaffFacilitation,
      documentChecklist: [
        {
          en: 'Sponsoring employer BRC, Certificate of Incorporation & board undertaking',
          fr: 'BRC de l’employeur parrain, certificat d’immatriculation & lettre d’engagement',
        },
        {
          en: 'Signed employment or secondment contract',
          fr: 'Contrat de travail ou lettre de détachement signée',
        },
        {
          en: 'Applicant passport bio-page, CV & relevant professional certificates',
          fr: 'Passeport du candidat, CV et justificatifs de qualification',
        },
        {
          en: 'Medical clearance & police clearance certificate as required',
          fr: 'Bilan médical et certificat de moralité selon la durée',
        },
      ],
      nextSteps: [
        {
          en: 'Confirm employer sponsorship readiness and exact deployment dates.',
          fr: 'Valider l’éligibilité de l’employeur parrain et le calendrier exact.',
        },
        {
          en: 'Submit entry visa and short-term permit request prior to travel.',
          fr: 'Déposer la demande de visa d’entrée et d’autorisation avant l’arrivée.',
        },
      ],
    };
  }

  if (input.profile === 'investor') {
    return {
      permitCode: 'OP_INVESTOR',
      permitTitle: {
        en: 'Occupation Permit — Investor',
        fr: 'Occupation Permit — Investisseur',
      },
      authorityRoute: {
        en: 'Economic Development Board (EDB) & Passport & Immigration Office',
        fr: 'Economic Development Board (EDB) & Bureau de l’Immigration',
      },
      summary: {
        en: 'Combines work and residence authorisation for founders and shareholders operating an active Mauritius company.',
        fr: 'Combine autorisation de travail et de résidence pour les fondateurs et actionnaires dirigeant une société mauricienne active.',
      },
      needsCompanyIncorporation,
      includesDependentCoordination,
      includesStaffFacilitation,
      documentChecklist: [
        {
          en: 'Valid passport, birth certificate & passport-size photographs',
          fr: 'Passeport valide, acte de naissance & photographies d’identité',
        },
        {
          en: 'Certificate of Incorporation, BRC, and share register (if company exists; otherwise prepared by Shaldo)',
          fr: 'Certificat de constitution, BRC et registre des actions (ou préparés par Shaldo)',
        },
        {
          en: 'Detailed business plan and projected turnover schedule',
          fr: 'Plan d’affaires détaillé et prévisions de chiffre d’affaires',
        },
        {
          en: 'Proof of qualifying initial investment transfer into a Mauritian corporate bank account',
          fr: 'Preuve du transfert d’investissement initial sur un compte bancaire mauricien',
        },
        {
          en: 'Medical certificate (completed locally or per EDB protocol) & police clearance',
          fr: 'Certificat médical et extrait de casier judiciaire',
        },
      ],
      nextSteps: [
        {
          en: needsCompanyIncorporation
            ? 'Incorporate your Mauritius Domestic or GBC entity via CBRIS first.'
            : 'Verify existing company BRC, shareholding, and resident director compliance.',
          fr: needsCompanyIncorporation
            ? 'Constituer votre société mauricienne via CBRIS en amont.'
            : 'Vérifier la BRC, l’actionnariat et la conformité de la société existante.',
        },
        {
          en: 'Open corporate bank account and document initial capital transfer.',
          fr: 'Ouvrir le compte bancaire professionnel et tracer l’apport initial.',
        },
        {
          en: includesStaffFacilitation
            ? 'Align Investor application with subsequent staff Professional Occupation Permits.'
            : 'Submit Investor Occupation Permit via EDB and book Passport & Immigration biometrics.',
          fr: includesStaffFacilitation
            ? 'Coordonner le permis Investisseur avec les futurs permis Professionnels des salariés.'
            : 'Déposer le dossier auprès de l’EDB et planifier le rendez-vous biométrique.',
        },
      ],
    };
  }

  if (input.profile === 'professional') {
    return {
      permitCode: 'OP_PROFESSIONAL',
      permitTitle: {
        en: 'Occupation Permit — Professional',
        fr: 'Occupation Permit — Professionnel',
      },
      authorityRoute: {
        en: 'Economic Development Board (EDB) & Passport & Immigration Office',
        fr: 'Economic Development Board (EDB) & Bureau de l’Immigration',
      },
      summary: {
        en: 'Authorises salaried expatriate specialists, managers, or staff employed under a compliant Mauritius employment contract.',
        fr: 'Autorise les cadres, spécialistes et salariés expatriés employés sous contrat conforme à Maurice.',
      },
      needsCompanyIncorporation,
      includesDependentCoordination,
      includesStaffFacilitation,
      documentChecklist: [
        {
          en: 'Signed Mauritius employment contract meeting statutory salary thresholds',
          fr: 'Contrat de travail mauricien signé respectant les seuils salariaux légaux',
        },
        {
          en: 'Employer Certificate of Incorporation, BRC & company undertaking letter',
          fr: 'Certificat d’immatriculation, BRC et lettre d’engagement de l’employeur',
        },
        {
          en: 'Certified academic degrees, professional licences & detailed CV',
          fr: 'Diplômes certifiés, agréments professionnels et CV détaillé',
        },
        {
          en: 'Valid passport, birth certificate & medical clearance',
          fr: 'Passeport valide, acte de naissance & bilan médical',
        },
      ],
      nextSteps: [
        {
          en: 'Audit employment contract terms against EDB Professional salary and sector criteria.',
          fr: 'Vérifier le contrat de travail au regard des critères EDB.',
        },
        {
          en: includesDependentCoordination
            ? 'Prepare apostilled marriage/birth records to submit dependent permits alongside the main application.'
            : 'Submit online EDB dossier and schedule in-person original document verification.',
          fr: includesDependentCoordination
            ? 'Préparer les actes d’état civil apostillés pour les permis dépendants conjoints.'
            : 'Soumettre le dossier EDB en ligne et planifier la vérification des originaux.',
        },
      ],
    };
  }

  if (input.profile === 'self-employed') {
    return {
      permitCode: 'OP_SELF_EMPLOYED',
      permitTitle: {
        en: 'Occupation Permit — Self-Employed',
        fr: 'Occupation Permit — Travailleur Indépendant',
      },
      authorityRoute: {
        en: 'Economic Development Board (EDB) & Passport & Immigration Office',
        fr: 'Economic Development Board (EDB) & Bureau de l’Immigration',
      },
      summary: {
        en: 'Designed for independent professionals operating a one-person service practice in Mauritius without employing external staff.',
        fr: 'Conçu pour les consultants et prestataires individuels exerçant seuls à Maurice sans salarié.',
      },
      needsCompanyIncorporation: false,
      includesDependentCoordination,
      includesStaffFacilitation: false,
      documentChecklist: [
        {
          en: 'Valid passport, birth certificate & CV demonstrating professional track record',
          fr: 'Passeport valide, acte de naissance & CV attestant de l’expérience',
        },
        {
          en: 'Business plan and at least two signed letters of intent from prospective clients',
          fr: 'Plan d’affaires et lettres d’intention signées de clients potentiels',
        },
        {
          en: 'Proof of qualifying initial funds transfer to a Mauritian personal/business bank account',
          fr: 'Preuve du transfert initial de fonds sur un compte bancaire à Maurice',
        },
        {
          en: 'Academic/professional qualifications & medical clearance',
          fr: 'Justificatifs de qualification & certificat médical',
        },
      ],
      nextSteps: [
        {
          en: 'Structure your service scope, client letters of intent, and Sole Trader BRC registration.',
          fr: 'Structurer l’activité, les lettres d’intention clients et la BRC individuelle.',
        },
        {
          en: 'Coordinate EDB submission, MRA Tax Account Number (TAN), and Immigration biometrics.',
          fr: 'Coordonner le dépôt EDB, le numéro fiscal MRA et la biométrie à l’Immigration.',
        },
      ],
    };
  }

  if (input.profile === 'retiree') {
    return {
      permitCode: 'RP_RETIRED',
      permitTitle: {
        en: 'Residence Permit — Retired Non-Citizen',
        fr: 'Permis de Résidence — Retraité Non-Citoyen',
      },
      authorityRoute: {
        en: 'Economic Development Board (EDB) & Passport & Immigration Office',
        fr: 'Economic Development Board (EDB) & Bureau de l’Immigration',
      },
      summary: {
        en: 'Long-term Mauritian residency pathway for non-citizens aged 50 or older funded through overseas income or savings transfers.',
        fr: 'Voie de résidence longue durée à Maurice pour non-citoyens de 50 ans et plus financée par transferts de revenus ou d’épargne.',
      },
      needsCompanyIncorporation: false,
      includesDependentCoordination,
      includesStaffFacilitation: false,
      documentChecklist: [
        {
          en: 'Valid passport & birth certificate (confirming age 50 or above)',
          fr: 'Passeport valide & acte de naissance (50 ans révolus minimum)',
        },
        {
          en: 'Bank statement and proof of qualifying initial and recurring overseas transfers',
          fr: 'Relevés bancaires et justificatifs des transferts initiaux et périodiques depuis l’étranger',
        },
        {
          en: 'Police clearance certificate from country of residence',
          fr: 'Extrait de casier judiciaire du pays de résidence',
        },
        {
          en: 'Medical certificate & proof of local residential address in Mauritius',
          fr: 'Certificat médical & justificatif d’hébergement ou bail à Maurice',
        },
      ],
      nextSteps: [
        {
          en: 'Prepare police clearance and apostilled civil records prior to departure.',
          fr: 'Obtenir le casier judiciaire et les actes d’état civil apostillés avant le départ.',
        },
        {
          en: 'Coordinate Mauritian bank account opening and EDB / Immigration submission.',
          fr: 'Coordonner l’ouverture de compte à Maurice et le dépôt EDB / Immigration.',
        },
      ],
    };
  }

  // Family / Dependent route
  return {
    permitCode: 'RP_DEPENDENT',
    permitTitle: {
      en: 'Residence Permit — Dependent',
      fr: 'Permis de Résidence — Dépendant Familial',
    },
    authorityRoute: {
      en: 'Passport & Immigration Office & EDB Liaison',
      fr: 'Bureau de l’Immigration & Liaison EDB',
    },
    summary: {
      en: 'Allows spouses, partners, and eligible children or parents to reside in Mauritius alongside a primary Occupation or Residence Permit holder.',
      fr: 'Permet au conjoint et aux enfants ou parents éligibles de résider à Maurice aux côtés d’un titulaire de permis principal.',
    },
    needsCompanyIncorporation: false,
    includesDependentCoordination: true,
    includesStaffFacilitation: false,
    documentChecklist: [
      {
        en: 'Copy of the principal holder’s valid Occupation or Residence Permit',
        fr: 'Copie du permis principal valide du conjoint ou parent parrain',
      },
      {
        en: 'Apostilled / legalised marriage certificate or birth certificates proving family link',
        fr: 'Acte de mariage ou actes de naissance apostillés / légalisés prouvant le lien familial',
      },
      {
        en: 'Valid passports for each dependent applicant & local proof of address',
        fr: 'Passeports valides pour chaque demandeur & justificatif de domicile à Maurice',
      },
      {
        en: 'Sponsorship undertaking letter & medical clearance where applicable',
        fr: 'Lettre de prise en charge et bilan médical selon l’âge',
      },
    ],
    nextSteps: [
      {
        en: 'Verify apostille/legalisation and certified English/French translation requirements for civil records.',
        fr: 'Vérifier l’apostille et les traductions certifiées des actes d’état civil.',
      },
      {
        en: 'Submit dependent dossier linked to the primary permit holder via Passport & Immigration liaison.',
        fr: 'Déposer le dossier dépendant rattaché au permis principal auprès de l’Immigration.',
      },
    ],
  };
}
