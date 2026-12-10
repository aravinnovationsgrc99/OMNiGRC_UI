import type { CoreDictionary } from "./schema";

export const CORE_ES: CoreDictionary = {
  meta: {
    locale: "es",
    nativeName: "Español",
    englishName: "Spanish",
  },
  common: {
    languageLabel: "Idioma",
    selectLanguage: "Seleccionar idioma de la interfaz",
    currentLanguageAnnouncement: "El idioma de la interfaz se ha cambiado a español",
    homeAriaLabel: "Inicio de OMNiGRC",
    themeToggleLabel: "Cambiar tema de color",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
    bookDemo: "Reservar demo",
    requestDemo: "Solicitar demo",
    bookWalkthrough: "Reservar recorrido de 20 min",
    learnMore: "Más información",
    explore: "Explorar",
    guide: "Guía",
    viewAll: "Ver todo",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    create: "Crear",
    search: "Buscar",
    filterAll: "Todos",
    reset: "Restablecer",
    backToHome: "Volver al inicio",
    loading: "Cargando…",
    submitting: "Enviando solicitud…",
    retry: "Reintentar",
    noResults: "No se encontraron registros coincidentes.",
    unexpectedError: "No pudimos completar su solicitud. Inténtelo de nuevo en unos momentos.",
    aiAdvisoryNotice:
      "La IA asesora; los responsables humanos de cumplimiento conservan la aprobación final.",
    regulatoryHumanReviewNotice:
      "Las referencias legales y regulatorias requieren revisión de asesoría jurídica cualificada.",
    illustrativeVisualNotice:
      "Concepto visual arquitectónico ilustrativo — no es una captura real del software en vivo.",
  },
  nav: {
    workflows: "Flujos de trabajo",
    workflowsHeading: "Diez flujos GRC conectados",
    frameworks: "Marcos normativos",
    frameworksHeading: "Estándares de cumplimiento compatibles",
    solutions: "Soluciones",
    solutionsHeading: "Por segmento de cliente",
    howItWorks: "Cómo funciona",
    trust: "Confianza y Seguridad",
    resources: "Recursos",
    pricing: "Precios",
    complianceHub: "Centro de Cumplimiento",
    allFrameworks: "Todos los marcos",
    becomePartner: "Ser socio",
    contactUs: "Contacto",
    aboutUs: "Nosotros",
    blog: "Blog Ctrl + GRC",
    resourceHub: "Centro de recursos",
    trustVault: "Bóveda de confianza",
    openMenu: "Alternar menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    allModulesLink: "Los 10 módulos GRC",
  },
  footer: {
    tagline: "Gestión unificada de riesgos, activos y controles de seguridad.",
    coreWorkflowsCol: "Flujos principales",
    frameworksCol: "Marcos normativos",
    solutionsCol: "Soluciones",
    resourcesCol: "Recursos",
    trustCol: "Confianza y Seguridad",
    tenantIsolated: "Inquilino aislado",
    tenantIsolatedDesc:
      "IA consultiva con minimización de datos. La IA asiste; la supervisión humana aprueba.",
    poweredBy: "Desarrollado por Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. Todos los derechos reservados.",
    privacyPolicy: "Política de privacidad",
    termsOfService: "Términos del servicio",
    securityOverview: "Resumen de seguridad",
  },
  forms: {
    fullNameLabel: "Nombre completo",
    fullNamePlaceholder: "Sofía Mendoza",
    workEmailLabel: "Correo corporativo",
    workEmailPlaceholder: "sofia@tuempresa.com",
    companyLabel: "Empresa / Organización",
    companyPlaceholder: "Acme Industrias",
    phoneLabel: "Teléfono",
    phonePlaceholder: "+34 6XX XXX XXX",
    messageLabel: "Alcance de cumplimiento o notas",
    messagePlaceholder: "Comparta marcos objetivo, plazos o requisitos del equipo…",
    requiredMark: "*",
    submitDemoCta: "Programar recorrido",
    submitContactCta: "Enviar mensaje",
    submitPartnerCta: "Enviar solicitud de socio",
    sessionDurationNote: "Sesión en vivo de 20 min",
    privacyConsentPrefix:
      "Protegido con validación de correo corporativo. Al enviar acepta nuestra",
    privacyConsentLink: "Política de privacidad",
    thankYouHeading: "Solicitud recibida",
    thankYouSubheading: "Redirigiendo a la página de confirmación…",
    continueButton: "Continuar a confirmación",
    errors: {
      nameRequired: "Por favor, ingrese su nombre completo.",
      nameTooShort: "El nombre debe tener al menos 2 caracteres.",
      emailRequired: "Por favor, ingrese su correo electrónico corporativo.",
      emailInvalid: "Por favor, ingrese una dirección de correo válida.",
      emailCorporateOnly:
        "Utilice un correo corporativo (no se aceptan Gmail, Yahoo ni Outlook).",
      companyRequired: "Por favor, ingrese el nombre de su empresa u organización.",
      phoneRequired: "Por favor, ingrese su número de teléfono de contacto.",
      phoneInvalid: "Ingrese un número de teléfono válido (7–15 dígitos).",
      messageRequired: "Incluya una breve descripción de su consulta.",
      submitFailed:
        "No se pudo enviar la solicitud. Inténtelo nuevamente o escriba a contact@omnigrc.co.",
      rateLimited:
        "Demasiados intentos de envío desde esta red. Espere antes de reintentar.",
      duplicateSubmission:
        "Ya existe una solicitud reciente registrada con este correo corporativo.",
    },
  },
  admin: {
    portalTitle: "Consola de administración OMNiGRC",
    loginTitle: "Acceso de administrador",
    loginSubtitle:
      "Acceda a solicitudes de demostración, publicación del blog y preferencias de idioma.",
    emailLabel: "Correo de administrador",
    passwordLabel: "Contraseña",
    signInButton: "Iniciar sesión",
    signingIn: "Iniciando sesión…",
    signOutButton: "Cerrar sesión",
    invalidCredentials: "Correo o contraseña inválidos. Verifique sus credenciales.",
    dashboardHeading: "Panel de operaciones",
    demoRequestsTab: "Solicitudes de demo y socios",
    blogPostsTab: "Artículos del blog",
    analyticsHeading: "Resumen de envíos",
    emptyRequestsTitle: "Aún no hay solicitudes",
    emptyRequestsDesc: "Las solicitudes entrantes de demo y asociación aparecerán aquí.",
    emptyPostsTitle: "No hay artículos publicados",
    emptyPostsDesc: "Cree su primer artículo GRC para publicarlo en Ctrl + GRC.",
    statusLabel: "Estado",
    actionsLabel: "Acciones",
    confirmDeletePost: "¿Confirmar la eliminación de este artículo? Esta acción no se puede deshacer.",
    localePreferenceSaved: "Preferencia de idioma sincronizada en su cuenta.",
    statusOptions: {
      PENDING: "Pendiente",
      CONTACTED: "Contactado",
      SCHEDULED: "Programado",
      COMPLETED: "Completado",
      ARCHIVED: "Archivado",
      PUBLISHED: "Publicado",
      DRAFT: "Borrador",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC: Plataforma unificada de gestión de riesgos, activos y controles",
    defaultDescription:
      "Unifique registros de riesgos, inventarios de activos, mapeo de controles, pruebas y evidencias auditables en una sola capa operativa.",
    routes: {
      home: {
        title: "OMNiGRC: Plataforma unificada de gestión de riesgos, activos y controles",
        description:
          "Supere las hojas de cálculo aisladas en ISO 27001, ISO 42001, SOC 2, GDPR, DPDP e HIPAA.",
      },
      compliance: {
        title: "Centro de gestión de cumplimiento empresarial",
        description:
          "Explore flujos conectados en OMNiGRC para ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 e HIPAA.",
      },
      frameworks: {
        title: "Soporte documentado de marcos normativos",
        description:
          "Mapee una vez y alinee ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023 e HIPAA.",
      },
      demo: {
        title: "Programe un recorrido en vivo de OMNiGRC",
        description:
          "Reserve una demostración de 20 minutos sobre matriz de riesgos, mapeo de controles y evidencias.",
      },
      pricing: {
        title: "Precios y alcance empresarial de OMNiGRC",
        description:
          "Alcance multimarco transparente para equipos ágiles de seguridad, empresas SaaS y líderes GRC.",
      },
      about: {
        title: "Acerca de OMNiGRC por Arav Innovations",
        description:
          "Conozca cómo OMNiGRC conecta riesgos, activos, controles y gobernanza de IA aprobada por humanos.",
      },
      contact: {
        title: "Contactar a OMNiGRC",
        description: "Comuníquese con el equipo de ingeniería, seguridad y alianzas de OMNiGRC.",
      },
      howItWorks: {
        title: "Cómo funciona OMNiGRC",
        description:
          "Arquitectura paso a paso que vincula activos, riesgos 5×5, controles compartidos y ciclos de prueba.",
      },
      trust: {
        title: "Arquitectura de Confianza y Seguridad de OMNiGRC",
        description:
          "Revise aislamiento multi-tenant, salvaguardas de privacidad y minimización de datos para IA.",
      },
      resources: {
        title: "Centro de recursos GRC y Blog Ctrl + GRC",
        description: "Guías prácticas, análisis comparativos y recursos de ingeniería de cumplimiento.",
      },
      partner: {
        title: "Conviértase en socio de OMNiGRC",
        description: "Colabore con OMNiGRC en alianzas MSSP, vCISO, auditoría y tecnología.",
      },
      lpIso27001: {
        title: "Software de cumplimiento ISO/IEC 27001:2022 SGSI",
        description:
          "Acelere su preparación ISO 27001, tratamiento de riesgos, controles del Anexo A y SoA.",
      },
      lpIso42001: {
        title: "Software de gobernanza de IA ISO/IEC 42001:2023 AIMS",
        description:
          "Inventaríe sistemas de IA, evalúe impactos algorítmicos del Anexo A y exija aprobación humana.",
      },
      lpSoc2: {
        title: "Software de cumplimiento continuo SOC 2 Type II",
        description:
          "Organice Criterios Comunes (CC1–CC9), ciclos 30/60/90 días y evidencias para auditores CPA.",
      },
      lpGdpr: {
        title: "Software de cumplimiento GDPR UE/RU y gobernanza RoPA",
        description:
          "Gestione registros Artículo 30, encargados Artículo 28, EIPD Artículo 35 y flujos Artículo 33.",
      },
      lpDpdp: {
        title: "Software de privacidad y cumplimiento DPDP Act 2023 (India)",
        description:
          "Estructure obligaciones de Data Fiduciary, avisos de consentimiento, derechos y medidas del art. 8.",
      },
      lpHipaa: {
        title: "Software de preparación HIPAA Security Rule y BAA",
        description:
          "Administre salvaguardas §164.308, §164.310 y §164.312 junto al registro de acuerdos BAA.",
      },
    },
  },
};
