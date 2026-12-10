import type { CoreDictionary } from "./schema";

export const CORE_EN: CoreDictionary = {
  meta: {
    locale: "en",
    nativeName: "English",
    englishName: "English",
  },
  common: {
    languageLabel: "Language",
    selectLanguage: "Select interface language",
    currentLanguageAnnouncement: "Interface language switched to English",
    homeAriaLabel: "OMNiGRC home",
    themeToggleLabel: "Toggle color theme",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    bookDemo: "Book a Demo",
    requestDemo: "Request Demo",
    bookWalkthrough: "Book a 20-Min Walkthrough",
    learnMore: "Learn more",
    explore: "Explore",
    guide: "Guide",
    viewAll: "View all",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    create: "Create",
    search: "Search",
    filterAll: "All",
    reset: "Reset",
    backToHome: "Back to Home",
    loading: "Loading…",
    submitting: "Submitting request…",
    retry: "Retry",
    noResults: "No matching records found.",
    unexpectedError: "Unable to complete your request. Please try again shortly.",
    aiAdvisoryNotice: "AI assists; human compliance owners retain final approval authority.",
    regulatoryHumanReviewNotice:
      "Legal and regulatory compliance references are flagged for qualified counsel review.",
    illustrativeVisualNotice:
      "Illustrative architectural visual concept—not an actual live software screenshot.",
  },
  nav: {
    workflows: "Workflows",
    workflowsHeading: "Ten Connected GRC Workflows",
    frameworks: "Frameworks",
    frameworksHeading: "Supported Compliance Standards",
    solutions: "Solutions",
    solutionsHeading: "By Customer Segment",
    howItWorks: "How It Works",
    trust: "Trust",
    resources: "Resources",
    pricing: "Pricing",
    complianceHub: "Compliance Hub",
    allFrameworks: "All Frameworks",
    becomePartner: "Become a Partner",
    contactUs: "Contact Us",
    aboutUs: "About Us",
    blog: "Ctrl + GRC Blog",
    resourceHub: "Resource Hub",
    trustVault: "Trust Vault",
    openMenu: "Toggle navigation menu",
    closeMenu: "Close navigation menu",
    allModulesLink: "All 10 GRC Modules",
  },
  footer: {
    tagline: "Unified Risk, Asset, and Control Management.",
    coreWorkflowsCol: "Core Workflows",
    frameworksCol: "Frameworks",
    solutionsCol: "Solutions",
    resourcesCol: "Resources",
    trustCol: "Trust & Security",
    tenantIsolated: "Tenant Isolated",
    tenantIsolatedDesc:
      "Advisory AI with data minimization. AI assists; human oversight approves.",
    poweredBy: "Powered by Arav Innovations",
    rightsReserved: "© 2026 OMNiGRC. All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    securityOverview: "Security Overview",
  },
  forms: {
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Ananya Sharma",
    workEmailLabel: "Work Email",
    workEmailPlaceholder: "ananya@yourcompany.com",
    companyLabel: "Company",
    companyPlaceholder: "Acme Enterprises",
    phoneLabel: "Phone",
    phonePlaceholder: "+91 98XXX XXXXX",
    messageLabel: "Compliance Scope or Notes",
    messagePlaceholder: "Share target frameworks, timelines, or team requirements…",
    requiredMark: "*",
    submitDemoCta: "Schedule Walkthrough",
    submitContactCta: "Send Message",
    submitPartnerCta: "Submit Partner Application",
    sessionDurationNote: "20-min live session",
    privacyConsentPrefix:
      "Protected by corporate email validation. By submitting you agree to our",
    privacyConsentLink: "Privacy Policy",
    thankYouHeading: "Request Received",
    thankYouSubheading: "Redirecting you to your confirmation page…",
    continueButton: "Continue to Confirmation",
    errors: {
      nameRequired: "Please enter your full name.",
      nameTooShort: "Name must be at least 2 characters.",
      emailRequired: "Please enter your corporate work email.",
      emailInvalid: "Please enter a valid email address.",
      emailCorporateOnly:
        "Please provide a corporate work email (Gmail, Yahoo, and Outlook are not accepted).",
      companyRequired: "Please enter your company or organisation name.",
      phoneRequired: "Please enter your contact phone number.",
      phoneInvalid: "Please enter a valid phone number (7–15 digits).",
      messageRequired: "Please include a brief description of your inquiry.",
      submitFailed:
        "Unable to submit request. Please try again or email us directly at contact@omnigrc.co.",
      rateLimited:
        "Too many submission attempts from this network. Please wait before trying again.",
      duplicateSubmission:
        "A recent request with this work email has already been recorded.",
    },
  },
  admin: {
    portalTitle: "OMNiGRC Admin Console",
    loginTitle: "Administrator Sign In",
    loginSubtitle:
      "Access OMNiGRC lead submissions, editorial blog publishing, and workspace language settings.",
    emailLabel: "Administrator Email",
    passwordLabel: "Password",
    signInButton: "Sign In",
    signingIn: "Signing in…",
    signOutButton: "Sign Out",
    invalidCredentials: "Invalid email or password. Please verify your credentials.",
    dashboardHeading: "Operations Dashboard",
    demoRequestsTab: "Demo & Partner Requests",
    blogPostsTab: "Blog Posts",
    analyticsHeading: "Submission Overview",
    emptyRequestsTitle: "No lead submissions yet",
    emptyRequestsDesc: "Incoming demo and partnership requests will appear here cleanly.",
    emptyPostsTitle: "No blog articles published",
    emptyPostsDesc: "Create your first GRC article to publish on Ctrl + GRC.",
    statusLabel: "Status",
    actionsLabel: "Actions",
    confirmDeletePost: "Confirm delete this article? This action cannot be undone.",
    localePreferenceSaved: "Language preference synchronized across your account.",
    statusOptions: {
      PENDING: "Pending",
      CONTACTED: "Contacted",
      SCHEDULED: "Scheduled",
      COMPLETED: "Completed",
      ARCHIVED: "Archived",
      PUBLISHED: "Published",
      DRAFT: "Draft",
    },
  },
  seo: {
    defaultTitle: "OMNiGRC: Unified Risk, Asset, and Security-Control Management Platform",
    defaultDescription:
      "Unify risk registers, asset inventories, control mapping, compliance testing, and defensible audit evidence into one operating layer.",
    routes: {
      home: {
        title: "OMNiGRC: Unified Risk, Asset, and Security-Control Management Platform",
        description:
          "Bridge disconnected spreadsheets and enterprise GRC overhead across ISO 27001, ISO 42001, SOC 2, GDPR, DPDP, and HIPAA.",
      },
      compliance: {
        title: "Enterprise Compliance Management Hub",
        description:
          "Explore OMNiGRC connected compliance workflows across ISO 27001, ISO 42001, SOC 2, GDPR, India DPDP Act 2023, and HIPAA.",
      },
      frameworks: {
        title: "Documented Compliance Framework Support",
        description:
          "Map once and align across ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023, and HIPAA Security Rule.",
      },
      demo: {
        title: "Schedule a Live OMNiGRC Walkthrough",
        description:
          "Book a 20-minute walkthrough covering risk scoring, control mapping, and continuous audit evidence.",
      },
      pricing: {
        title: "OMNiGRC Pricing & Enterprise Scoping",
        description:
          "Transparent multi-framework scoping designed for lean security teams, scaling SaaS organizations, and enterprise GRC leaders.",
      },
      about: {
        title: "About OMNiGRC by Arav Innovations",
        description:
          "Learn how OMNiGRC connects risk, assets, controls, and human-ratified AI governance.",
      },
      contact: {
        title: "Contact OMNiGRC",
        description: "Reach the OMNiGRC engineering, security, and partnership team.",
      },
      howItWorks: {
        title: "How OMNiGRC Works",
        description:
          "Step-by-step architecture connecting asset scope, 5×5 risk analysis, control crosswalks, and testing cadences.",
      },
      trust: {
        title: "OMNiGRC Trust & Security Architecture",
        description:
          "Inspect OMNiGRC tenant isolation, privacy safeguards, and responsible AI data minimization controls.",
      },
      resources: {
        title: "GRC Resource Hub & Ctrl + GRC Blog",
        description: "Guides, framework crosswalk insights, and practical compliance engineering resources.",
      },
      partner: {
        title: "Become an OMNiGRC Partner",
        description: "Collaborate with OMNiGRC across MSSP, vCISO, audit advisory, and technology partnerships.",
      },
      lpIso27001: {
        title: "ISO/IEC 27001:2022 ISMS Compliance Software",
        description:
          "Accelerate ISO 27001 readiness, risk treatment, Annex A controls, and Statement of Applicability management.",
      },
      lpIso42001: {
        title: "ISO/IEC 42001:2023 AI Governance & AIMS Readiness Software",
        description:
          "Catalog AI systems, evaluate algorithmic impact under Annex A, and enforce human ratification gates.",
      },
      lpSoc2: {
        title: "Continuous SOC 2 Type II Compliance Software",
        description:
          "Organize Common Criteria (CC1–CC9), 30/60/90-day testing cadences, and CPA auditor workpapers.",
      },
      lpGdpr: {
        title: "EU & UK GDPR Compliance & RoPA Governance Software",
        description:
          "Manage Article 30 RoPA registers, Article 28 sub-processors, Article 35 DPIAs, and counsel-gated Art. 33 workflows.",
      },
      lpDpdp: {
        title: "India DPDP Act 2023 Privacy & Compliance Software",
        description:
          "Operationalize Data Fiduciary obligations, Consent notices, Data Principal rights, and Section 8 safeguards.",
      },
      lpHipaa: {
        title: "HIPAA Security Rule Readiness & BAA Governance Software",
        description:
          "Maintain §164.308 Administrative, §164.310 Physical, and §164.312 Technical Safeguards and BAA registers.",
      },
    },
  },
};
