import type { Locale } from "./config";

export interface GlossaryEntry {
  termId: string;
  domain:
    | "risk_control"
    | "audit"
    | "governance"
    | "evidence_assessment"
    | "iso27001"
    | "iso42001"
    | "soc2"
    | "gdpr"
    | "dpdp"
    | "hipaa";
  sourceEn: string;
  humanReviewRequired?: boolean;
  notes: string;
  translations: Record<Locale, string>;
}

/**
 * Official names, identifiers, and statutory citations preserved verbatim across all locales.
 */
export const NON_TRANSLATABLE_IDENTIFIERS: readonly string[] = [
  "OMNiGRC",
  "Arav Innovations",
  "ISO/IEC 27001:2022",
  "ISO/IEC 42001:2023",
  "AICPA SOC 2",
  "CC1–CC9",
  "GDPR",
  "UK GDPR",
  "India DPDP Act 2023",
  "DPDP Act 2023",
  "HIPAA",
  "45 CFR Parts 160 & 164",
  "§164.308",
  "§164.310",
  "§164.312",
  "§164.314",
  "ePHI",
  "RoPA",
  "DPIA",
  "SCCs",
  "BAA",
  "RBAC",
  "MFA",
  "SSO",
  "AW-18503231155",
];

/**
 * Canonical enterprise GRC terminology glossary across all 8 locales.
 * Regulatory & legal terms include humanReviewRequired flags for counsel sign-off.
 */
export const GRC_GLOSSARY: GlossaryEntry[] = [
  {
    termId: "risk_register",
    domain: "risk_control",
    sourceEn: "Risk Register",
    notes: "Central organizational log of threats, likelihood, impact, and treatments.",
    translations: {
      en: "Risk Register",
      hi: "जोखिम रजिस्टर",
      ar: "سجل المخاطر",
      fr: "Registre des risques",
      es: "Registro de riesgos",
      nl: "Risicoregister",
      ga: "Clár Rioscaí",
      pl: "Rejestr ryzyk",
    },
  },
  {
    termId: "control_mapping",
    domain: "risk_control",
    sourceEn: "Control Mapping",
    notes: "Associating internal safeguards once across multiple regulatory standards.",
    translations: {
      en: "Control Mapping",
      hi: "नियंत्रण मानचित्रण",
      ar: "ربط الضوابط",
      fr: "Cartographie des contrôles",
      es: "Mapeo de controles",
      nl: "Beheersingskoppeling",
      ga: "Mapáil Rialuithe",
      pl: "Mapowanie kontroli",
    },
  },
  {
    termId: "residual_risk",
    domain: "risk_control",
    sourceEn: "Residual Risk",
    notes: "Remaining likelihood × impact score after applied controls.",
    translations: {
      en: "Residual Risk",
      hi: "अवशिष्ट जोखिम",
      ar: "المخاطر المتبقية",
      fr: "Risque résiduel",
      es: "Riesgo residual",
      nl: "Restrisico",
      ga: "Riosca Iarmharach",
      pl: "Ryzyko rezydualne",
    },
  },
  {
    termId: "audit_readiness",
    domain: "audit",
    sourceEn: "Audit Readiness",
    notes: "Preparedness of control evidence and test trails before external audit examination.",
    translations: {
      en: "Audit Readiness",
      hi: "ऑडिट तत्परता",
      ar: "الجاهزية للتدقيق",
      fr: "Préparation aux audits",
      es: "Preparación para auditorías",
      nl: "Auditgereedheid",
      ga: "Ullmhacht Iniúchta",
      pl: "Gotowość do audytu",
    },
  },
  {
    termId: "evidence_vault",
    domain: "evidence_assessment",
    sourceEn: "Evidence Vault",
    notes: "Indexed external evidence references and proof verification cadence.",
    translations: {
      en: "Evidence Vault",
      hi: "साक्ष्य तिजोरी",
      ar: "خزينة الأدلة",
      fr: "Coffre de preuves",
      es: "Repositorio de evidencias",
      nl: "Bewijskluis",
      ga: "Taisce Fianaise",
      pl: "Repozytorium dowodów",
    },
  },
  {
    termId: "human_oversight",
    domain: "governance",
    sourceEn: "Human Oversight & Approval",
    notes: "Mandatory compliance owner ratification; AI only advises.",
    translations: {
      en: "Human Oversight & Approval",
      hi: "मानव निगरानी और अनुमोदन",
      ar: "الإشراف البشري والاعتماد",
      fr: "Supervision humaine et validation",
      es: "Supervisión humana y aprobación",
      nl: "Menselijk toezicht en goedkeuring",
      ga: "Maoirseacht Dhaonna & Faomhadh",
      pl: "Nadzór ludzki i zatwierdzenie",
    },
  },
  {
    termId: "isms_soa",
    domain: "iso27001",
    sourceEn: "Statement of Applicability (SoA)",
    humanReviewRequired: true,
    notes: "Mandatory ISO/IEC 27001:2022 Clause 6.1.3 justification of Annex A controls.",
    translations: {
      en: "Statement of Applicability (SoA)",
      hi: "प्रयोज्यता विवरण (SoA)",
      ar: "بيان قابلية التطبيق (SoA)",
      fr: "Déclaration d'applicabilité (DdA)",
      es: "Declaración de Aplicabilidad (SoA)",
      nl: "Verklaring van toepasselijkheid (VvT)",
      ga: "Ráiteas Infheidhmeachta (SoA)",
      pl: "Deklaracja Stosowania (SoA)",
    },
  },
  {
    termId: "aims_impact",
    domain: "iso42001",
    sourceEn: "AI System Impact Assessment",
    humanReviewRequired: true,
    notes: "ISO/IEC 42001:2023 Annex A.5 evaluation of societal, ethical, and bias impacts.",
    translations: {
      en: "AI System Impact Assessment",
      hi: "एआई प्रणाली प्रभाव मूल्यांकन",
      ar: "تقييم أثر نظام الذكاء الاصطناعي",
      fr: "Évaluation d'impact des systèmes d'IA",
      es: "Evaluación de impacto del sistema de IA",
      nl: "Effectbeoordeling van AI-systemen",
      ga: "Measúnú Tionchair Córais AI",
      pl: "Ocena wpływu systemu AI",
    },
  },
  {
    termId: "trust_services_criteria",
    domain: "soc2",
    sourceEn: "Trust Services Criteria (CC1–CC9)",
    humanReviewRequired: true,
    notes: "AICPA SOC 2 examination criteria inspected by independent CPA auditors.",
    translations: {
      en: "Trust Services Criteria (CC1–CC9)",
      hi: "ट्रस्ट सर्विसेज मानदंड (CC1–CC9)",
      ar: "معايير خدمات الثقة (CC1–CC9)",
      fr: "Critères des services de confiance (CC1–CC9)",
      es: "Criterios de Servicios de Confianza (CC1–CC9)",
      nl: "Trust Services-criteria (CC1–CC9)",
      ga: "Critéir Seirbhísí Iontaobhais (CC1–CC9)",
      pl: "Kryteria Trust Services (CC1–CC9)",
    },
  },
  {
    termId: "ropa_dpia",
    domain: "gdpr",
    sourceEn: "Record of Processing Activities (RoPA)",
    humanReviewRequired: true,
    notes: "GDPR Article 30 statutory inventory of personal data processing.",
    translations: {
      en: "Record of Processing Activities (RoPA)",
      hi: "प्रसंस्करण गतिविधियों का रिकॉर्ड (RoPA)",
      ar: "سجل أنشطة المعالجة (RoPA)",
      fr: "Registre des activités de traitement (RoPA)",
      es: "Registro de Actividades de Tratamiento (RoPA)",
      nl: "Register van verwerkingsactiviteiten (RoPA)",
      ga: "Taifead ar Ghníomhaíochtaí Próiseála (RoPA)",
      pl: "Rejestr Czynności Przetwarzania (RoPA)",
    },
  },
  {
    termId: "data_fiduciary",
    domain: "dpdp",
    sourceEn: "Data Fiduciary & Data Principal",
    humanReviewRequired: true,
    notes: "Statutory legal terms under India DPDP Act 2023; retain statutory sense.",
    translations: {
      en: "Data Fiduciary & Data Principal",
      hi: "डेटा फिड्यूशियरी और डेटा प्रिंसिपल",
      ar: "أمين البيانات وصاحب البيانات (Data Fiduciary / Principal)",
      fr: "Fiduciaire de données et Titulaire de données",
      es: "Fiduciario de datos y Titular de datos",
      nl: "Gegevensbeheerder (Data Fiduciary) & Betrokkene",
      ga: "Iontaobhaí Sonraí & Príomhaí Sonraí",
      pl: "Powiernik danych i Podmiot danych",
    },
  },
  {
    termId: "hipaa_baa",
    domain: "hipaa",
    sourceEn: "Business Associate Agreement (BAA)",
    humanReviewRequired: true,
    notes: "Mandatory 45 CFR §164.314 contract governing ePHI vendor safeguards.",
    translations: {
      en: "Business Associate Agreement (BAA)",
      hi: "बिजनेस एसोसिएट अनुबंध (BAA)",
      ar: "اتفاقية شريك الأعمال (BAA)",
      fr: "Accord d'association commerciale (BAA)",
      es: "Acuerdo de Asociado Comercial (BAA)",
      nl: "Business Associate Agreement (BAA)",
      ga: "Comhaontú Comhpháirtí Gnó (BAA)",
      pl: "Umowa Partnera Biznesowego (BAA)",
    },
  },
];
