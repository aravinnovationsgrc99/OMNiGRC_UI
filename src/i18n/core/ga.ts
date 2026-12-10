import type { CoreDictionary } from "./schema";

export const CORE_GA: CoreDictionary = {
  meta: {
    locale: "ga",
    nativeName: "Gaeilge",
    englishName: "Irish",
  },
  common: {
    languageLabel: "Teanga",
    selectLanguage: "Roghnaigh teanga an chomhéadain",
    currentLanguageAnnouncement: "Athraíodh teanga an chomhéadain go Gaeilge",
    homeAriaLabel: "Baile OMNiGRC",
    themeToggleLabel: "Scoránaigh téama datha",
    lightMode: "Mód geal",
    darkMode: "Mód dorcha",
    bookDemo: "Cuir Taispeántas in Áirithe",
    requestDemo: "Iarr Taispeántas",
    bookWalkthrough: "Cuir Siúlóid 20 Nóim in Áirithe",
    learnMore: "Foghlaim níos mó",
    explore: "Iniúchadh",
    guide: "Treoir",
    viewAll: "Féach ar fad",
    save: "Sábháil",
    cancel: "Cealaigh",
    delete: "Scrios",
    edit: "Cuir in eagar",
    create: "Cruthaigh",
    search: "Cuardaigh",
    filterAll: "Uile",
    reset: "Athshocraigh",
    backToHome: "Ar ais chuig an mBaile",
    loading: "Ag lódáil…",
    submitting: "Iarratas á sheoladh…",
    retry: "Bain triail eile as",
    noResults: "Níor aimsíodh aon taifid mheaitseála.",
    unexpectedError: "Níorbh fhéidir d’iarratas a chríochnú. Bain triail eile as ar ball.",
    aiAdvisoryNotice:
      "Tugann AI comhairle amháin; coimeádann úinéirí daonna comhlíonta an t-údarás faofa deiridh.",
    regulatoryHumanReviewNotice:
      "Tá tagairtí dlíthiúla agus rialála marcáilte le haghaidh athbhreithnithe ag comhairleoirí dlí cáilithe.",
    illustrativeVisualNotice:
      "Coincheap físiúil ailtireachta léiritheach — ní gabháil scáileáin beo den bhogearra é.",
  },
  nav: {
    workflows: "Sreafaí Oibre",
    workflowsHeading: "Deich Sreabhadh Oibre GRC Nasctha",
    frameworks: "Creataí",
    frameworksHeading: "Caighdeáin Chomhlíonta Tacaithe",
    solutions: "Réitigh",
    solutionsHeading: "De réir Deighleog Chustaiméara",
    howItWorks: "Conas a Oibríonn Sé",
    trust: "Iontaobhas & Slándáil",
    resources: "Acmhainní",
    pricing: "Praghsáil",
    complianceHub: "Mol Comhlíonta",
    allFrameworks: "Gach Creat",
    becomePartner: "Bí i do Chomhpháirtí",
    contactUs: "Déan Teagmháil Linn",
    aboutUs: "Fúinn",
    blog: "Blag Ctrl + GRC",
    resourceHub: "Mol Acmhainní",
    trustVault: "Taisce Iontaobhais",
    openMenu: "Scoránaigh an roghchlár nascleanúna",
    closeMenu: "Dún an roghchlár nascleanúna",
    allModulesLink: "Gach 10 Modúl GRC",
  },
  footer: {
    tagline: "Bainistíocht Aontaithe Riosca, Sócmhainní agus Rialuithe.",
    coreWorkflowsCol: "Croí-Shreafaí Oibre",
    frameworksCol: "Creataí",
    solutionsCol: "Réitigh",
    resourcesCol: "Acmhainní",
    trustCol: "Iontaobhas & Slándáil",
    tenantIsolated: "Tionónta Scoite",
    tenantIsolatedDesc:
      "AI comhairleach le híoslaghdú sonraí. Cuidíonn AI; faomhann maoirseacht dhaonna.",
    poweredBy: "Cumhachtaithe ag Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. Gach ceart ar cosaint.",
    privacyPolicy: "Beartas Príobháideachais",
    termsOfService: "Téarmaí Seirbhíse",
    securityOverview: "Forbhreathnú Slándála",
  },
  forms: {
    fullNameLabel: "Ainm Iomlán",
    fullNamePlaceholder: "Aoife Ní Bhroin",
    workEmailLabel: "Ríomhphost Oibre",
    workEmailPlaceholder: "aoife@dochuideachta.ie",
    companyLabel: "Cuideachta / Eagraíocht",
    companyPlaceholder: "Acme Éire Teo",
    phoneLabel: "Uimhir Fhóin",
    phonePlaceholder: "+353 8X XXX XXXX",
    messageLabel: "Scóip Chomhlíonta nó Nótaí",
    messagePlaceholder: "Roinn sprioc-chreataí, amlínte nó riachtanais foirne…",
    requiredMark: "*",
    submitDemoCta: "Sceideal Siúlóid",
    submitContactCta: "Seol Teachtaireacht",
    submitPartnerCta: "Cuir Iarratas Comhpháirtíochta Isteach",
    sessionDurationNote: "Seisiún beo 20 nóiméad",
    privacyConsentPrefix:
      "Cosanta ag bailíochtú ríomhphoist chorparáidigh. Trí chur isteach aontaíonn tú lenár",
    privacyConsentLink: "Bheartas Príobháideachais",
    thankYouHeading: "Iarratas Faighte",
    thankYouSubheading: "Ag atreorú chuig do leathanach deimhnithe…",
    continueButton: "Lean ar aghaidh go Deimhniú",
    errors: {
      nameRequired: "Cuir isteach d’ainm iomlán le do thoil.",
      nameTooShort: "Caithfidh 2 charachtar ar a laghad a bheith san ainm.",
      emailRequired: "Cuir isteach do ríomhphost oibre corparáideach le do thoil.",
      emailInvalid: "Cuir isteach seoladh ríomhphoist bailí le do thoil.",
      emailCorporateOnly:
        "Úsáid ríomhphost oibre corparáideach (ní ghlactar le Gmail, Yahoo ná Outlook).",
      companyRequired: "Cuir isteach ainm do chuideachta nó d’eagraíochta le do thoil.",
      phoneRequired: "Cuir isteach d’uimhir fhóin teagmhála le do thoil.",
      phoneInvalid: "Cuir isteach uimhir fhóin bailí (7–15 dhigit).",
      messageRequired: "Cuir cur síos gairid ar d’fhiosrúchán san áireamh.",
      submitFailed:
        "Níorbh fhéidir an t-iarratas a sheoladh. Bain triail eile as nó seol ríomhphost chuig contact@omnigrc.co.",
      rateLimited:
        "An iomarca iarrachtaí seolta ón líonra seo. Fan nóiméad sula mbainfidh tú triail eile as.",
      duplicateSubmission:
        "Taifeadadh iarratas le déanaí leis an ríomhphost oibre seo cheana féin.",
    },
  },
  admin: {
    portalTitle: "Consól Riaracháin OMNiGRC",
    loginTitle: "Síniú Isteach Riarthóra",
    loginSubtitle:
      "Rochtain ar iarratais taispeántais, foilsiú blag agus roghanna teanga an spás oibre.",
    emailLabel: "Ríomhphost Riarthóra",
    passwordLabel: "Pasfhocal",
    signInButton: "Sínigh Isteach",
    signingIn: "Ag síniú isteach…",
    signOutButton: "Sínigh Amach",
    invalidCredentials: "Ríomhphost nó pasfhocal neamhbhailí. Deimhnigh do dhintiúir.",
    dashboardHeading: "Deais Oibríochtaí",
    demoRequestsTab: "Iarratais Taispeántais & Comhpháirtíochta",
    blogPostsTab: "Ailt Bhlag",
    analyticsHeading: "Achoimre ar Aighneachtaí",
    emptyRequestsTitle: "Gan aon aighneachtaí fós",
    emptyRequestsDesc: "Beidh iarratais taispeántais agus comhpháirtíochta le feiceáil anseo.",
    emptyPostsTitle: "Níl aon ailt bhlag foilsithe",
    emptyPostsDesc: "Cruthaigh do chéad alt GRC le foilsiú ar Ctrl + GRC.",
    statusLabel: "Stádas",
    actionsLabel: "Gníomhartha",
    confirmDeletePost: "An bhfuil tú cinnte gur mian leat an t-alt seo a scriosadh? Ní féidir é seo a chealú.",
    localePreferenceSaved: "Sioncronaíodh an rogha teanga ar do chuntas.",
    statusOptions: {
      PENDING: "Ar feitheamh",
      CONTACTED: "Teagmháil déanta",
      SCHEDULED: "Sceidealta",
      COMPLETED: "Críochnaithe",
      ARCHIVED: "Curtha sa chartlann",
      PUBLISHED: "Foilsithe",
      DRAFT: "Dréacht",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC: Ardán Aontaithe Bainistíochta Riosca, Sócmhainní & Rialuithe",
    defaultDescription:
      "Aontaigh cláir riosca, fardail sócmhainní, mapáil rialuithe, tástáil chomhlíonta agus fianaise iniúchta in aon sraith amháin.",
    routes: {
      home: {
        title: "OMNiGRC: Ardán Aontaithe Bainistíochta Riosca, Sócmhainní & Rialuithe",
        description:
          "Ceangail scarbhileoga scoite trasna ISO 27001, ISO 42001, SOC 2, GDPR, DPDP agus HIPAA.",
      },
      compliance: {
        title: "Mol Bainistíochta Comhlíonta Fiontair",
        description:
          "Iniúch sreafaí oibre comhlíonta nasctha OMNiGRC trasna ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 agus HIPAA.",
      },
      frameworks: {
        title: "Tacaíocht Doiciméadaithe Creataí Comhlíonta",
        description:
          "Déan mapáil uair amháin trasna ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 agus HIPAA.",
      },
      demo: {
        title: "Sceideal Siúlóid Bheo OMNiGRC",
        description:
          "Cuir taispeántas 20 nóiméad in áirithe ar scóráil riosca, mapáil rialuithe agus fianaise iniúchta.",
      },
      pricing: {
        title: "Praghsáil & Scóip Fiontair OMNiGRC",
        description:
          "Scóip thrédhearcach il-chreata d’fhoirne slándála, eagraíochtaí SaaS agus ceannairí GRC.",
      },
      about: {
        title: "Faoi OMNiGRC le Arav Innovations",
        description:
          "Foghlaim conas a cheanglaíonn OMNiGRC riosca, sócmhainní, rialuithe agus rialachas AI faofa ag daoine.",
      },
      contact: {
        title: "Déan Teagmháil le OMNiGRC",
        description: "Déan teagmháil le foireann innealtóireachta, slándála agus comhpháirtíochta OMNiGRC.",
      },
      howItWorks: {
        title: "Conas a Oibríonn OMNiGRC",
        description:
          "Ailtireacht chéim ar chéim a nascann scóip sócmhainní, anailís riosca 5×5 agus rialuithe roinnte.",
      },
      trust: {
        title: "Ailtireacht Iontaobhais & Slándála OMNiGRC",
        description:
          "Iniúch scaradh tionóntaí, coimircí príobháideachais agus rialuithe íoslaghdaithe sonraí AI.",
      },
      resources: {
        title: "Mol Acmhainní GRC & Blag Ctrl + GRC",
        description: "Treoracha praiticiúla, léargais tras-mapála agus acmhainní innealtóireachta comhlíonta.",
      },
      partner: {
        title: "Bí i do Chomhpháirtí OMNiGRC",
        description: "Comhoibrigh le OMNiGRC i gcomhpháirtíochtaí MSSP, vCISO, iniúchta agus teicneolaíochta.",
      },
      lpIso27001: {
        title: "Bogearraí Comhlíonta ISO/IEC 27001:2022 ISMS",
        description:
          "Luathaigh ullmhacht ISO 27001, cóireáil riosca, rialuithe Iarscríbhinn A agus bainistíocht SoA.",
      },
      lpIso42001: {
        title: "Bogearraí Rialachais AI & AIMS ISO/IEC 42001:2023",
        description:
          "Cláraigh córais AI, déan measúnú tionchair faoi Iarscríbhinn A agus cuir faomhadh daonna i bhfeidhm.",
      },
      lpSoc2: {
        title: "Bogearraí Comhlíonta Leanúnaigh SOC 2 Type II",
        description:
          "Eagraigh Critéir Choiteanna (CC1–CC9), timthriallta 30/60/90 lá agus páipéir oibre CPA.",
      },
      lpGdpr: {
        title: "Bogearraí Comhlíonta GDPR & Rialachais RoPA AE/RA",
        description:
          "Bainistigh cláir Airteagal 30, fo-phróiseálaithe Airteagal 28, DPIA Airteagal 35 agus sreafaí Airteagal 33.",
      },
      lpDpdp: {
        title: "Bogearraí Príobháideachais DPDP Act 2023 (India)",
        description:
          "Feidhmigh dualgais Data Fiduciary, fógraí toilithe, cearta agus coimircí Alt 8.",
      },
      lpHipaa: {
        title: "Bogearraí Ullmhachta HIPAA Security Rule & BAA",
        description:
          "Bainistigh coimircí riaracháin §164.308, fisiciúla §164.310, teicniúla §164.312 agus cláir BAA.",
      },
    },
  },
};
