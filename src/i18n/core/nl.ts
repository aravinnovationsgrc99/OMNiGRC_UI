import type { CoreDictionary } from "./schema";

export const CORE_NL: CoreDictionary = {
  meta: {
    locale: "nl",
    nativeName: "Nederlands",
    englishName: "Dutch",
  },
  common: {
    languageLabel: "Taal",
    selectLanguage: "Selecteer interfacetaal",
    currentLanguageAnnouncement: "De interfacetaal is gewijzigd naar Nederlands",
    homeAriaLabel: "OMNiGRC startpagina",
    themeToggleLabel: "Kleurenthema wijzigen",
    lightMode: "Lichte modus",
    darkMode: "Donkere modus",
    bookDemo: "Plan een demo",
    requestDemo: "Demo aanvragen",
    bookWalkthrough: "Plan rondleiding van 20 min",
    learnMore: "Meer informatie",
    explore: "Verkennen",
    guide: "Gids",
    viewAll: "Alles bekijken",
    save: "Opslaan",
    cancel: "Annuleren",
    delete: "Verwijderen",
    edit: "Bewerken",
    create: "Aanmaken",
    search: "Zoeken",
    filterAll: "Alles",
    reset: "Herstellen",
    backToHome: "Terug naar home",
    loading: "Laden…",
    submitting: "Aanvraag verzenden…",
    retry: "Opnieuw proberen",
    noResults: "Geen overeenkomende gegevens gevonden.",
    unexpectedError: "Uw aanvraag kon niet worden voltooid. Probeer het zo meteen opnieuw.",
    aiAdvisoryNotice:
      "AI adviseert uitsluitend; menselijke compliance-verantwoordelijken behouden de definitieve goedkeuring.",
    regulatoryHumanReviewNotice:
      "Juridische en regelgevende verwijzingen zijn gemarkeerd voor toetsing door gekwalificeerd advies.",
    illustrativeVisualNotice:
      "Illustratief architectuurconcept — geen schermafbeelding van live productiesoftware.",
  },
  nav: {
    workflows: "Werkstromen",
    workflowsHeading: "Tien verbonden GRC-werkstromen",
    frameworks: "Normenkaders",
    frameworksHeading: "Ondersteunde compliancenormen",
    solutions: "Oplossingen",
    solutionsHeading: "Per klantsegment",
    howItWorks: "Hoe het werkt",
    trust: "Vertrouwen & Beveiliging",
    resources: "Bronnen",
    pricing: "Prijzen",
    complianceHub: "Compliance Hub",
    allFrameworks: "Alle normenkaders",
    becomePartner: "Word partner",
    contactUs: "Contact",
    aboutUs: "Over ons",
    blog: "Ctrl + GRC Blog",
    resourceHub: "Kennisbank",
    trustVault: "Trust Vault",
    openMenu: "Navigatiemenu openen of sluiten",
    closeMenu: "Navigatiemenu sluiten",
    allModulesLink: "Alle 10 GRC-modules",
  },
  footer: {
    tagline: "Geïntegreerd beheer van risico’s, bedrijfsmiddelen en beheersmaatregelen.",
    coreWorkflowsCol: "Kernwerkstromen",
    frameworksCol: "Normenkaders",
    solutionsCol: "Oplossingen",
    resourcesCol: "Bronnen",
    trustCol: "Vertrouwen & Beveiliging",
    tenantIsolated: "Tenant-geïsoleerd",
    tenantIsolatedDesc:
      "Adviserende AI met dataminimalisatie. AI ondersteunt; menselijk toezicht keurt goed.",
    poweredBy: "Mogelijk gemaakt door Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. Alle rechten voorbehouden.",
    privacyPolicy: "Privacybeleid",
    termsOfService: "Servicevoorwaarden",
    securityOverview: "Beveiligingsoverzicht",
  },
  forms: {
    fullNameLabel: "Volledige naam",
    fullNamePlaceholder: "Sanne de Vries",
    workEmailLabel: "Zakelijk e-mailadres",
    workEmailPlaceholder: "sanne@uwbedrijf.nl",
    companyLabel: "Bedrijf / Organisatie",
    companyPlaceholder: "Acme Groep",
    phoneLabel: "Telefoonnummer",
    phonePlaceholder: "+31 6 XX XX XX XX",
    messageLabel: "Compliancescope of toelichting",
    messagePlaceholder: "Deel gewenste normen, tijdlijnen of teamvereisten…",
    requiredMark: "*",
    submitDemoCta: "Rondleiding plannen",
    submitContactCta: "Bericht verzenden",
    submitPartnerCta: "Partneraanvraag verzenden",
    sessionDurationNote: "Livesessie van 20 min",
    privacyConsentPrefix:
      "Beveiligd met zakelijke e-mailvalidatie. Door te verzenden gaat u akkoord met ons",
    privacyConsentLink: "Privacybeleid",
    thankYouHeading: "Aanvraag ontvangen",
    thankYouSubheading: "U wordt doorgestuurd naar de bevestigingspagina…",
    continueButton: "Doorgaan naar bevestiging",
    errors: {
      nameRequired: "Vul uw volledige naam in.",
      nameTooShort: "Naam moet minstens 2 tekens bevatten.",
      emailRequired: "Vul uw zakelijke e-mailadres in.",
      emailInvalid: "Vul een geldig e-mailadres in.",
      emailCorporateOnly:
        "Gebruik een zakelijk e-mailadres (Gmail, Yahoo en Outlook worden niet geaccepteerd).",
      companyRequired: "Vul de naam van uw bedrijf of organisatie in.",
      phoneRequired: "Vul uw telefoonnummer in.",
      phoneInvalid: "Vul een geldig telefoonnummer in (7–15 cijfers).",
      messageRequired: "Geef een korte omschrijving van uw vraag.",
      submitFailed:
        "Kan aanvraag niet verzenden. Probeer het opnieuw of mail naar contact@omnigrc.co.",
      rateLimited:
        "Te veel verzendpogingen vanaf dit netwerk. Wacht even en probeer opnieuw.",
      duplicateSubmission:
        "Er is onlangs al een aanvraag geregistreerd met dit zakelijke e-mailadres.",
    },
  },
  admin: {
    portalTitle: "OMNiGRC Beheerconsole",
    loginTitle: "Beheerder inloggen",
    loginSubtitle:
      "Beheer demo-aanvragen, blogpublicaties en uw werkruimtetaalvoorkeur.",
    emailLabel: "E-mailadres beheerder",
    passwordLabel: "Wachtwoord",
    signInButton: "Inloggen",
    signingIn: "Inloggen…",
    signOutButton: "Uitloggen",
    invalidCredentials: "Ongeldig e-mailadres of wachtwoord. Controleer uw gegevens.",
    dashboardHeading: "Operationeel dashboard",
    demoRequestsTab: "Demo- & partneraanvragen",
    blogPostsTab: "Blogartikelen",
    analyticsHeading: "Overzicht inzendingen",
    emptyRequestsTitle: "Nog geen aanvragen",
    emptyRequestsDesc: "Binnenkomende demo- en partneraanvragen verschijnen hier.",
    emptyPostsTitle: "Geen blogartikelen gepubliceerd",
    emptyPostsDesc: "Maak uw eerste GRC-artikel aan voor Ctrl + GRC.",
    statusLabel: "Status",
    actionsLabel: "Acties",
    confirmDeletePost: "Dit artikel verwijderen? Deze actie kan niet ongedaan worden gemaakt.",
    localePreferenceSaved: "Taalvoorkeur gesynchroniseerd met uw account.",
    statusOptions: {
      PENDING: "In behandeling",
      CONTACTED: "Gecontacteerd",
      SCHEDULED: "Ingepland",
      COMPLETED: "Afgerond",
      ARCHIVED: "Gearchiveerd",
      PUBLISHED: "Gepubliceerd",
      DRAFT: "Concept",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC: Geïntegreerd platform voor risico-, asset- en controlebeheer",
    defaultDescription:
      "Verenig risicoregisters, assetinventarissen, controlekoppeling, testen en controleerbaar auditbewijs in één laag.",
    routes: {
      home: {
        title: "OMNiGRC: Geïntegreerd platform voor risico-, asset- en controlebeheer",
        description:
          "Vervang losse spreadsheets voor ISO 27001, ISO 42001, SOC 2, GDPR, DPDP en HIPAA.",
      },
      compliance: {
        title: "Enterprise Compliance Management Hub",
        description:
          "Ontdek verbonden compliance-werkstromen in OMNiGRC voor ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 en HIPAA.",
      },
      frameworks: {
        title: "Ondersteunde normenkaders en documentatie",
        description:
          "Koppel eenmalig en voldoe aan ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 en HIPAA.",
      },
      demo: {
        title: "Plan een live rondleiding door OMNiGRC",
        description:
          "Boek een demo van 20 minuten over risicoscoring, controlekoppeling en continu auditbewijs.",
      },
      pricing: {
        title: "OMNiGRC Prijzen en enterprise-scoping",
        description:
          "Transparante multi-framework scoping voor securityteams, groeiende SaaS-bedrijven en GRC-leiders.",
      },
      about: {
        title: "Over OMNiGRC door Arav Innovations",
        description:
          "Lees hoe OMNiGRC risico’s, assets, beheersmaatregelen en menselijk goedgekeurde AI-governance verbindt.",
      },
      contact: {
        title: "Contact opnemen met OMNiGRC",
        description: "Neem contact op met het engineering-, security- en partnerteam van OMNiGRC.",
      },
      howItWorks: {
        title: "Hoe OMNiGRC werkt",
        description:
          "Stapsgewijze architectuur die assetscope, 5×5-risicoanalyse, crosswalks en testritmes verbindt.",
      },
      trust: {
        title: "OMNiGRC Vertrouwens- & Beveiligingsarchitectuur",
        description:
          "Bekijk tenantisolatie, privacywaarborgen en dataminimalisatie voor verantwoorde AI.",
      },
      resources: {
        title: "GRC Kennisbank & Ctrl + GRC Blog",
        description: "Praktische gidsen, normvergelijkingen en compliance-engineering bronnen.",
      },
      partner: {
        title: "Word partner van OMNiGRC",
        description: "Werk samen met OMNiGRC als MSSP, vCISO, auditadviseur of technologiepartner.",
      },
      lpIso27001: {
        title: "ISO/IEC 27001:2022 ISMS Compliance Software",
        description:
          "Versnel ISO 27001-gereedheid, risicobehandeling, Annex A-maatregelen en VvT-beheer.",
      },
      lpIso42001: {
        title: "ISO/IEC 42001:2023 AI Governance & AIMS Software",
        description:
          "Inventariseer AI-systemen, voer Annex A-effectbeoordelingen uit en borg menselijke goedkeuring.",
      },
      lpSoc2: {
        title: "Continue SOC 2 Type II Compliance Software",
        description:
          "Structureer CC1–CC9, 30/60/90-daagse testcycli en dossiers voor externe CPA-auditors.",
      },
      lpGdpr: {
        title: "EU & UK GDPR Compliance & RoPA Governance Software",
        description:
          "Beheer Artikel 30-registers, Artikel 28-verwerkers, Artikel 35 DPIA’s en Artikel 33-procedures.",
      },
      lpDpdp: {
        title: "India DPDP Act 2023 Privacy- & Compliancesoftware",
        description:
          "Operationaliseer plichten van Gegevensbeheerder, toestemmingen, rechten en sectie 8-waarborgen.",
      },
      lpHipaa: {
        title: "HIPAA Security Rule & BAA Governance Software",
        description:
          "Organiseer §164.308 administratieve, §164.310 fysieke en §164.312 technische maatregelen en BAA-registers.",
      },
    },
  },
};
