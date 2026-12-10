import type { CoreDictionary } from "./schema";

export const CORE_FR: CoreDictionary = {
  meta: {
    locale: "fr",
    nativeName: "Français",
    englishName: "French",
  },
  common: {
    languageLabel: "Langue",
    selectLanguage: "Sélectionner la langue de l’interface",
    currentLanguageAnnouncement: "La langue de l’interface a été basculée vers le français",
    homeAriaLabel: "Accueil OMNiGRC",
    themeToggleLabel: "Changer le thème de couleur",
    lightMode: "Mode clair",
    darkMode: "Mode sombre",
    bookDemo: "Réserver une démo",
    requestDemo: "Demander une démo",
    bookWalkthrough: "Réserver une présentation de 20 min",
    learnMore: "En savoir plus",
    explore: "Explorer",
    guide: "Guide",
    viewAll: "Tout voir",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    create: "Créer",
    search: "Rechercher",
    filterAll: "Tout",
    reset: "Réinitialiser",
    backToHome: "Retour à l’accueil",
    loading: "Chargement…",
    submitting: "Envoi de la demande…",
    retry: "Réessayer",
    noResults: "Aucun enregistrement correspondant trouvé.",
    unexpectedError: "Impossible de traiter votre demande. Veuillez réessayer sous peu.",
    aiAdvisoryNotice:
      "L’IA assiste l’analyse ; les responsables humains de conformité conservent l’approbation finale.",
    regulatoryHumanReviewNotice:
      "Les références juridiques et réglementaires nécessitent une validation par un juriste qualifié.",
    illustrativeVisualNotice:
      "Concept visuel architectural illustratif — il ne s’agit pas d’une capture d’écran du logiciel en direct.",
  },
  nav: {
    workflows: "Flux de travail",
    workflowsHeading: "Dix flux de travail GRC connectés",
    frameworks: "Référentiels",
    frameworksHeading: "Normes de conformité prises en charge",
    solutions: "Solutions",
    solutionsHeading: "Par profil d’organisation",
    howItWorks: "Comment ça marche",
    trust: "Confiance & Sécurité",
    resources: "Ressources",
    pricing: "Tarifs",
    complianceHub: "Centre de conformité",
    allFrameworks: "Tous les référentiels",
    becomePartner: "Devenir partenaire",
    contactUs: "Nous contacter",
    aboutUs: "À propos",
    blog: "Blog Ctrl + GRC",
    resourceHub: "Centre de ressources",
    trustVault: "Coffre de confiance",
    openMenu: "Afficher ou masquer le menu de navigation",
    closeMenu: "Fermer le menu de navigation",
    allModulesLink: "Les 10 modules GRC",
  },
  footer: {
    tagline: "Gestion unifiée des risques, des actifs et des contrôles.",
    coreWorkflowsCol: "Flux principaux",
    frameworksCol: "Référentiels",
    solutionsCol: "Solutions",
    resourcesCol: "Ressources",
    trustCol: "Confiance & Sécurité",
    tenantIsolated: "Isolation par locataire",
    tenantIsolatedDesc:
      "IA consultative avec minimisation des données. L’IA propose ; la supervision humaine valide.",
    poweredBy: "Propulsé par Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. Tous droits réservés.",
    privacyPolicy: "Politique de confidentialité",
    termsOfService: "Conditions d’utilisation",
    securityOverview: "Aperçu sécurité",
  },
  forms: {
    fullNameLabel: "Nom complet",
    fullNamePlaceholder: "Camille Laurent",
    workEmailLabel: "E-mail professionnel",
    workEmailPlaceholder: "camille@votreentreprise.com",
    companyLabel: "Entreprise / Organisation",
    companyPlaceholder: "Acme Entreprises",
    phoneLabel: "Téléphone",
    phonePlaceholder: "+33 6 XX XX XX XX",
    messageLabel: "Périmètre de conformité ou remarques",
    messagePlaceholder: "Précisez vos référentiels cibles, échéances ou besoins…",
    requiredMark: "*",
    submitDemoCta: "Planifier la démonstration",
    submitContactCta: "Envoyer le message",
    submitPartnerCta: "Soumettre la candidature partenaire",
    sessionDurationNote: "Session en direct de 20 min",
    privacyConsentPrefix:
      "Protégé par validation d’e-mail d’entreprise. En soumettant, vous acceptez notre",
    privacyConsentLink: "Politique de confidentialité",
    thankYouHeading: "Demande reçue",
    thankYouSubheading: "Redirection vers votre page de confirmation…",
    continueButton: "Continuer vers la confirmation",
    errors: {
      nameRequired: "Veuillez saisir votre nom complet.",
      nameTooShort: "Le nom doit comporter au moins 2 caractères.",
      emailRequired: "Veuillez saisir votre e-mail professionnel.",
      emailInvalid: "Veuillez saisir une adresse e-mail valide.",
      emailCorporateOnly:
        "Veuillez fournir un e-mail professionnel (Gmail, Yahoo et Outlook ne sont pas acceptés).",
      companyRequired: "Veuillez saisir le nom de votre entreprise ou organisation.",
      phoneRequired: "Veuillez saisir votre numéro de téléphone.",
      phoneInvalid: "Veuillez saisir un numéro de téléphone valide (7 à 15 chiffres).",
      messageRequired: "Veuillez décrire brièvement votre demande.",
      submitFailed:
        "Impossible d’envoyer la demande. Veuillez réessayer ou écrire à contact@omnigrc.co.",
      rateLimited:
        "Trop de tentatives depuis ce réseau. Veuillez patienter avant de réessayer.",
      duplicateSubmission:
        "Une demande récente avec cet e-mail professionnel a déjà été enregistrée.",
    },
  },
  admin: {
    portalTitle: "Console d’administration OMNiGRC",
    loginTitle: "Connexion administrateur",
    loginSubtitle:
      "Accédez aux demandes de démo, à la gestion éditoriale du blog et à la langue de l’espace.",
    emailLabel: "E-mail administrateur",
    passwordLabel: "Mot de passe",
    signInButton: "Se connecter",
    signingIn: "Connexion…",
    signOutButton: "Se déconnecter",
    invalidCredentials: "E-mail ou mot de passe invalide. Vérifiez vos identifiants.",
    dashboardHeading: "Tableau de bord des opérations",
    demoRequestsTab: "Demandes de démo et partenaires",
    blogPostsTab: "Articles du blog",
    analyticsHeading: "Synthèse des demandes",
    emptyRequestsTitle: "Aucune demande pour le moment",
    emptyRequestsDesc: "Les nouvelles demandes de démo et de partenariat apparaîtront ici.",
    emptyPostsTitle: "Aucun article publié",
    emptyPostsDesc: "Créez votre premier article GRC pour le publier sur Ctrl + GRC.",
    statusLabel: "Statut",
    actionsLabel: "Actions",
    confirmDeletePost: "Confirmer la suppression de cet article ? Cette action est irréversible.",
    localePreferenceSaved: "Préférence linguistique synchronisée sur votre compte.",
    statusOptions: {
      PENDING: "En attente",
      CONTACTED: "Contacté",
      SCHEDULED: "Planifié",
      COMPLETED: "Terminé",
      ARCHIVED: "Archivé",
      PUBLISHED: "Publié",
      DRAFT: "Brouillon",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC : Plateforme unifiée de gestion des risques, actifs et contrôles",
    defaultDescription:
      "Unifiez registres de risques, inventaires d’actifs, cartographie des contrôles et preuves d’audit dans une couche opérationnelle unique.",
    routes: {
      home: {
        title: "OMNiGRC : Plateforme unifiée de gestion des risques, actifs et contrôles",
        description:
          "Remplacez les tableurs dispersés pour ISO 27001, ISO 42001, SOC 2, GDPR, DPDP et HIPAA.",
      },
      compliance: {
        title: "Centre de gestion de la conformité d’entreprise",
        description:
          "Explorez les flux de conformité connectés OMNiGRC pour ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 et HIPAA.",
      },
      frameworks: {
        title: "Référentiels de conformité pris en charge",
        description:
          "Cartographiez une fois vos contrôles pour ISO 27001, ISO 42001, SOC 2, GDPR, DPDP et HIPAA.",
      },
      demo: {
        title: "Planifier une démonstration en direct OMNiGRC",
        description:
          "Réservez une session de 20 minutes sur l’évaluation des risques, la cartographie et les preuves continues.",
      },
      pricing: {
        title: "Tarification et périmètre entreprise OMNiGRC",
        description:
          "Tarification multi-référentiels claire pour équipes sécurité agiles, éditeurs SaaS et directions GRC.",
      },
      about: {
        title: "À propos d’OMNiGRC par Arav Innovations",
        description:
          "Découvrez comment OMNiGRC relie risques, actifs, contrôles et gouvernance IA validée par l’humain.",
      },
      contact: {
        title: "Contacter OMNiGRC",
        description: "Contactez l’équipe ingénierie, sécurité et partenariats d’OMNiGRC.",
      },
      howItWorks: {
        title: "Comment fonctionne OMNiGRC",
        description:
          "Architecture étape par étape reliant périmètre d’actifs, matrice 5×5, contrôles croisés et tests.",
      },
      trust: {
        title: "Confiance et architecture de sécurité OMNiGRC",
        description:
          "Consultez l’isolation par locataire, les garanties de confidentialité et la minimisation des données IA.",
      },
      resources: {
        title: "Centre de ressources GRC et Blog Ctrl + GRC",
        description: "Guides, analyses comparatives de référentiels et ressources d’ingénierie conformité.",
      },
      partner: {
        title: "Devenir partenaire OMNiGRC",
        description: "Collaborez avec OMNiGRC via des partenariats MSSP, vCISO, audit et technologie.",
      },
      lpIso27001: {
        title: "Logiciel de conformité ISO/IEC 27001:2022 SMSI",
        description:
          "Accélérez la préparation ISO 27001, le traitement des risques, l’Annexe A et la Déclaration d’applicabilité.",
      },
      lpIso42001: {
        title: "Logiciel de gouvernance IA ISO/IEC 42001:2023 SMIA",
        description:
          "Inventoriez les systèmes d’IA, évaluez les impacts selon l’Annexe A et imposez l’approbation humaine.",
      },
      lpSoc2: {
        title: "Logiciel de conformité continue SOC 2 Type II",
        description:
          "Organisez les critères CC1–CC9, les cycles de test 30/60/90 jours et les dossiers pour auditeurs CPA.",
      },
      lpGdpr: {
        title: "Logiciel de gouvernance GDPR UE/RU et registre RoPA",
        description:
          "Gérez les registres Article 30, sous-traitants Article 28, AIPD Article 35 et flux Article 33.",
      },
      lpDpdp: {
        title: "Logiciel de conformité DPDP Act 2023 (Inde)",
        description:
          "Opérationnalisez les obligations des fiduciaires, consentements, droits et mesures de l’article 8.",
      },
      lpHipaa: {
        title: "Logiciel de préparation HIPAA Security Rule et BAA",
        description:
          "Maintenez les garanties §164.308, §164.310 et §164.312 ainsi que le registre des accords BAA.",
      },
    },
  },
};
