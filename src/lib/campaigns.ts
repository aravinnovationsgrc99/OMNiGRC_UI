/**
 * OMNiGRC Campaign Personalization & Resolution Registry
 * Single source of truth for the 6 supported compliance campaigns and generic fallback.
 * Never invents campaign names from arbitrary URL parameters.
 */

import type { CampaignAttributionCookie, CampaignAttributionData } from "@/lib/attribution";
import { extractLocaleFromPathname } from "@/i18n/config";

export type SupportedCampaignId =
  | "iso-27001"
  | "soc-2"
  | "dpdp"
  | "iso-42001"
  | "gdpr"
  | "hipaa";

export interface CampaignContentConfig {
  id: SupportedCampaignId;
  name: string;
  shortLabel: string;
  badgeText: string;
  heroHeading: string;
  heroDescription: string;
  walkthroughTitle: string;
  walkthroughDescription: string;
  highlights: string[];
  formTitle: string;
  formDescription: string;
  messagePlaceholder: string;
  thankYouHeading: string;
  thankYouDescription: string;
  thankYouNextSteps: string[];
  landingPages: string[];
  /** Explicit normalized tokens that map to this campaign */
  tokens: string[];
}

export const SUPPORTED_CAMPAIGNS: Record<SupportedCampaignId, CampaignContentConfig> = {
  "iso-27001": {
    id: "iso-27001",
    name: "ISO 27001 Compliance",
    shortLabel: "ISO 27001",
    badgeText: "ISO/IEC 27001:2022 Campaign",
    heroHeading: "Request an ISO 27001 Compliance Walkthrough",
    heroDescription:
      "See how OMNiGRC automates ISMS risk assessments, Annex A control mapping, Statement of Applicability (SoA) generation, and continuous audit evidence collection.",
    walkthroughTitle: "Tailored ISO 27001 Technical Walkthrough",
    walkthroughDescription:
      "Focused on practical ISO/IEC 27001:2022 readiness, risk-to-control traceability, and audit-ready evidence workflows for lean security teams.",
    highlights: [
      "Live walkthrough of ISO/IEC 27001:2022 Annex A controls and Statement of Applicability (SoA)",
      "See the 5x5 Risk Matrix linked directly to information assets and risk treatment plans",
      "Explore Advisory AI control mapping with human-in-the-loop approval workflows",
      "Review rolling 30/60/90-day internal audit and surveillance testing readiness",
      "Discuss deployment options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
    ],
    formTitle: "Request Your ISO 27001 Demo",
    formDescription:
      "Share your details and an ISO 27001 GRC specialist will coordinate a tailored platform walkthrough.",
    messagePlaceholder:
      "e.g. Targeting ISO 27001:2022 certification in Q3, need SoA automation and risk register alignment...",
    thankYouHeading: "Thank You — ISO 27001 Walkthrough Requested",
    thankYouDescription:
      "Your ISO 27001 Compliance demo request has been received. Our GRC specialists will follow up shortly to schedule your tailored session.",
    thankYouNextSteps: [
      "Our ISO 27001 specialists review your scope, asset footprint, and certification timeline.",
      "We prepare a live walkthrough covering Annex A controls, SoA workflows, and risk treatment.",
      "All architectural and compliance discussions remain strictly confidential.",
    ],
    landingPages: ["/lp/iso-27001", "/frameworks/iso-27001"],
    tokens: ["iso-27001", "iso27001", "iso_27001", "iso 27001", "isms"],
  },
  "soc-2": {
    id: "soc-2",
    name: "SOC 2 Compliance",
    shortLabel: "SOC 2",
    badgeText: "SOC 2 Type I & II Campaign",
    heroHeading: "Request a SOC 2 Compliance Walkthrough",
    heroDescription:
      "See how OMNiGRC streamlines Trust Services Criteria mapping, continuous control monitoring, and audit-ready evidence collection for SOC 2 Type I and Type II.",
    walkthroughTitle: "Tailored SOC 2 Technical Walkthrough",
    walkthroughDescription:
      "Focused on accelerating SOC 2 readiness, reducing manual screenshot chasing, and maintaining continuous Trust Services Criteria compliance.",
    highlights: [
      "Live mapping across Security, Availability, Confidentiality, Processing Integrity, and Privacy criteria",
      "Automated evidence tracking and control ownership assignments across engineering and IT",
      "Cross-framework control reuse with ISO 27001, HIPAA, and GDPR",
      "Rolling 30/60/90-day compliance testing board to catch control drift before the audit window",
      "Discuss deployment options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
    ],
    formTitle: "Request Your SOC 2 Demo",
    formDescription:
      "Share your details and a SOC 2 specialist will connect to schedule a tailored technical walkthrough.",
    messagePlaceholder:
      "e.g. Preparing for SOC 2 Type II observation window, looking to automate control testing...",
    thankYouHeading: "Thank You — SOC 2 Walkthrough Requested",
    thankYouDescription:
      "Your SOC 2 Compliance demo request has been received. Our team will reach out shortly to coordinate your walkthrough.",
    thankYouNextSteps: [
      "Our SOC 2 specialists review your target Trust Services Criteria and audit timeline.",
      "We prepare a live demonstration of continuous control monitoring and evidence workflows.",
      "All architectural and compliance discussions remain strictly confidential.",
    ],
    landingPages: ["/lp/soc-2", "/frameworks/soc-2"],
    tokens: ["soc-2", "soc2", "soc_2", "soc 2"],
  },
  dpdp: {
    id: "dpdp",
    name: "DPDP Compliance",
    shortLabel: "DPDP Act",
    badgeText: "India DPDP Act 2023 Campaign",
    heroHeading: "Request a DPDP Compliance Walkthrough",
    heroDescription:
      "See how OMNiGRC operationalizes India's Digital Personal Data Protection (DPDP) Act 2023 — from consent governance and data principal rights to breach readiness.",
    walkthroughTitle: "Tailored DPDP Compliance Walkthrough",
    walkthroughDescription:
      "Focused on Data Fiduciary obligations, verifiable consent workflows, data inventory mapping, and Significant Data Fiduciary readiness.",
    highlights: [
      "Live walkthrough of DPDP Act 2023 obligations, notice & consent governance, and retention tracking",
      "Data Principal rights (access, correction, erasure, grievance redressal) workflow management",
      "Asset & personal data repository mapping linked to privacy risks and protective controls",
      "Third-party Data Processor oversight and breach notification readiness checklists",
      "Discuss deployment options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
    ],
    formTitle: "Request Your DPDP Compliance Demo",
    formDescription:
      "Share your details and a privacy & DPDP specialist will coordinate a tailored platform walkthrough.",
    messagePlaceholder:
      "e.g. Implementing DPDP Act 2023 compliance, consent tracking, and Data Processor governance...",
    thankYouHeading: "Thank You — DPDP Walkthrough Requested",
    thankYouDescription:
      "Your DPDP Compliance demo request has been received. Our privacy specialists will follow up shortly to arrange your walkthrough.",
    thankYouNextSteps: [
      "Our DPDP specialists review your Data Fiduciary scope and processing workflows.",
      "We prepare a live walkthrough of consent governance, data mapping, and breach readiness.",
      "All architectural and privacy discussions remain strictly confidential.",
    ],
    landingPages: ["/lp/dpdp-compliance", "/lp/dpdp", "/frameworks/dpdp"],
    tokens: ["dpdp", "dpdp-compliance", "dpdp_compliance", "dpdp act", "dpdpa"],
  },
  "iso-42001": {
    id: "iso-42001",
    name: "AI Governance – ISO 42001",
    shortLabel: "ISO 42001",
    badgeText: "AI Governance · ISO/IEC 42001",
    heroHeading: "Request an AI Governance (ISO 42001) Walkthrough",
    heroDescription:
      "See how OMNiGRC helps organizations establish an AI Management System (AIMS), conduct AI impact assessments, and govern model risks under ISO/IEC 42001.",
    walkthroughTitle: "Tailored ISO 42001 AI Governance Walkthrough",
    walkthroughDescription:
      "Focused on practical AI system inventory, AI risk & impact assessments, human-oversight controls, and ISO 42001 Annex A alignment.",
    highlights: [
      "Live walkthrough of ISO/IEC 42001 AI Management System (AIMS) controls and Annex A mapping",
      "AI system & model inventory connected to bias, transparency, and data lineage risk assessments",
      "Algorithmic Impact Assessment (AIA) templates and human-in-the-loop governance workflows",
      "Unified control reuse across ISO 42001, ISO 27001, and GDPR privacy requirements",
      "Discuss deployment options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
    ],
    formTitle: "Request Your AI Governance Demo",
    formDescription:
      "Share your details and an AI Governance specialist will coordinate a tailored ISO 42001 walkthrough.",
    messagePlaceholder:
      "e.g. Building an ISO 42001 AIMS for enterprise AI/LLM deployments and impact assessments...",
    thankYouHeading: "Thank You — AI Governance Walkthrough Requested",
    thankYouDescription:
      "Your AI Governance – ISO 42001 demo request has been received. Our team will reach out shortly to schedule your walkthrough.",
    thankYouNextSteps: [
      "Our AI Governance specialists review your AI system inventory and ISO 42001 readiness goals.",
      "We prepare a live walkthrough of AIMS controls, AI impact assessments, and risk tracking.",
      "All architectural and AI governance discussions remain strictly confidential.",
    ],
    landingPages: ["/lp/iso-42001", "/frameworks/iso-42001"],
    tokens: ["iso-42001", "iso42001", "iso_42001", "iso 42001", "ai-governance", "ai_governance", "aims"],
  },
  gdpr: {
    id: "gdpr",
    name: "GDPR Compliance",
    shortLabel: "GDPR",
    badgeText: "EU/UK GDPR Compliance Campaign",
    heroHeading: "Request a GDPR Compliance Walkthrough",
    heroDescription:
      "See how OMNiGRC unifies Records of Processing Activities (RoPA), Data Protection Impact Assessments (DPIA), vendor oversight, and DSAR workflows.",
    walkthroughTitle: "Tailored GDPR Technical Walkthrough",
    walkthroughDescription:
      "Focused on operationalizing Article 30 RoPA, DPIA risk workflows, cross-border transfer controls, and continuous privacy governance.",
    highlights: [
      "Live walkthrough of Article 30 Records of Processing Activities (RoPA) and data flow mapping",
      "Streamlined DPIA workflows linked directly to technical and organizational measures (TOMs)",
      "Data Subject Access Request (DSAR) tracking and 72-hour breach response readiness",
      "Third-party processor & sub-processor DPA and transfer impact tracking",
      "Discuss deployment options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
    ],
    formTitle: "Request Your GDPR Demo",
    formDescription:
      "Share your details and a privacy GRC specialist will connect to schedule a tailored GDPR walkthrough.",
    messagePlaceholder:
      "e.g. Automating RoPA, DPIA workflows, and processor risk reviews across EU/UK entities...",
    thankYouHeading: "Thank You — GDPR Walkthrough Requested",
    thankYouDescription:
      "Your GDPR Compliance demo request has been received. Our privacy team will follow up shortly to coordinate your walkthrough.",
    thankYouNextSteps: [
      "Our GDPR specialists review your processing footprint and privacy governance priorities.",
      "We prepare a live walkthrough of RoPA, DPIA, and technical/organizational control mapping.",
      "All architectural and privacy discussions remain strictly confidential.",
    ],
    landingPages: ["/lp/gdpr", "/frameworks/gdpr"],
    tokens: ["gdpr", "gdpr-compliance", "gdpr_compliance"],
  },
  hipaa: {
    id: "hipaa",
    name: "HIPAA Compliance",
    shortLabel: "HIPAA",
    badgeText: "HIPAA Security & Privacy Campaign",
    heroHeading: "Request a HIPAA Compliance Walkthrough",
    heroDescription:
      "See how OMNiGRC helps Covered Entities and Business Associates maintain continuous ePHI safeguards, Security Rule compliance, and BAA governance.",
    walkthroughTitle: "Tailored HIPAA Technical Walkthrough",
    walkthroughDescription:
      "Focused on Administrative, Physical, and Technical Safeguards, ePHI risk analysis, and Business Associate Agreement (BAA) tracking.",
    highlights: [
      "Live mapping of HIPAA Security Rule Administrative, Physical, and Technical Safeguards",
      "OCR-aligned ePHI Risk Analysis connected to asset repositories and remediation tracking",
      "Business Associate Agreement (BAA) and healthcare vendor risk lifecycle management",
      "Cross-framework control reuse with SOC 2 Type II and ISO 27001",
      "Discuss deployment options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
    ],
    formTitle: "Request Your HIPAA Demo",
    formDescription:
      "Share your details and a healthcare compliance specialist will schedule a tailored HIPAA walkthrough.",
    messagePlaceholder:
      "e.g. Conducting annual ePHI risk analysis and managing Business Associate safeguards...",
    thankYouHeading: "Thank You — HIPAA Walkthrough Requested",
    thankYouDescription:
      "Your HIPAA Compliance demo request has been received. Our healthcare compliance team will reach out shortly.",
    thankYouNextSteps: [
      "Our HIPAA specialists review your Covered Entity or Business Associate safeguard scope.",
      "We prepare a live walkthrough of ePHI risk analysis, safeguard controls, and BAA tracking.",
      "All architectural and compliance discussions remain strictly confidential.",
    ],
    landingPages: ["/lp/hipaa", "/frameworks/hipaa"],
    tokens: ["hipaa", "hipaa-compliance", "hipaa_compliance", "ephi"],
  },
};

export const GENERIC_DEMO_CONTENT = {
  heroHeading: "Request a walkthrough of the OMNiGRC platform.",
  heroDescription:
    "See how OMNiGRC unifies risk registers, asset inventories, control mapping, and compliance testing in one connected operating workflow for lean teams.",
  walkthroughTitle: "Tailored Technical Walkthrough",
  walkthroughDescription:
    "Our walkthroughs focus on operational capabilities, data isolation boundaries, and practical framework alignment without aggressive sales pitches.",
  highlights: [
    "Live demonstration mapped to your target frameworks (ISO 27001, ISO 42001, SOC 2, GDPR, DPDP, HIPAA)",
    "See the 5x5 Risk Matrix connected directly to asset repositories and protective controls",
    "Explore the Advisory AI control mapper with data minimization & human approval workflows",
    "Review the Compliance Testing Board with rolling 30/60/90-day visibility",
    "Discuss deployment model options (Shared SaaS, Private MSSP, or Customer-Controlled Docker)",
  ],
  formTitle: "Request Your Demo Walkthrough",
  formDescription:
    "Fill in your details and a GRC specialist will connect to coordinate a personalized session.",
  messagePlaceholder:
    "e.g. Target ISO 27001 & SOC 2, looking to streamline risk register and evidence collection...",
  thankYouHeading: "Thank You!",
  thankYouDescription:
    "Your submission has been received successfully. Our team will get back to you shortly.",
  thankYouNextSteps: [
    "Our GRC specialists review your requirements and target compliance frameworks.",
    "Our team will follow up directly to arrange a walkthrough and discuss next steps.",
    "All communication and architectural discussions remain strictly confidential.",
  ],
};

const CAMPAIGN_LIST = Object.values(SUPPORTED_CAMPAIGNS);

/**
 * Matches an explicit campaign identifier or UTM campaign string against the 6 supported campaigns.
 * Returns null if no supported campaign matches (never invents arbitrary campaign names).
 */
export function matchCampaignByToken(rawValue?: string | null): CampaignContentConfig | null {
  if (!rawValue || typeof rawValue !== "string") return null;
  const normalized = rawValue.trim().toLowerCase();
  if (!normalized) return null;

  // Direct ID or exact name match first
  if (normalized in SUPPORTED_CAMPAIGNS) {
    return SUPPORTED_CAMPAIGNS[normalized as SupportedCampaignId];
  }

  for (const campaign of CAMPAIGN_LIST) {
    if (campaign.name.toLowerCase() === normalized) {
      return campaign;
    }
    for (const token of campaign.tokens) {
      // Match whole token or delimited token inside campaign strings (e.g. "google_iso27001_search")
      if (normalized === token) {
        return campaign;
      }
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const boundaryRegex = new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i");
      if (boundaryRegex.test(normalized)) {
        return campaign;
      }
    }
  }

  return null;
}

/**
 * Matches a landing page pathname (e.g. "/lp/iso-27001", "/en/lp/soc-2", "/frameworks/hipaa")
 * against the 6 supported campaigns.
 */
export function matchCampaignByPath(rawPath?: string | null): CampaignContentConfig | null {
  if (!rawPath || typeof rawPath !== "string") return null;
  let pathname = rawPath.trim().toLowerCase();
  if (!pathname) return null;

  // Strip URL origin if a full URL was passed
  try {
    if (pathname.startsWith("http://") || pathname.startsWith("https://")) {
      pathname = new URL(pathname).pathname.toLowerCase();
    }
  } catch {
    // Keep as-is
  }

  // Strip query string / hash
  pathname = pathname.split("?")[0].split("#")[0];

  // Strip optional supported locale prefix (e.g. /es/lp/iso-27001 -> /lp/iso-27001) without stripping /lp/
  pathname = extractLocaleFromPathname(pathname).strippedPathname;

  for (const campaign of CAMPAIGN_LIST) {
    if (campaign.landingPages.some((lp) => pathname === lp || pathname.startsWith(`${lp}/`))) {
      return campaign;
    }
  }

  return null;
}

export interface ResolveCampaignInput {
  searchParams?: URLSearchParams | { get: (name: string) => string | null } | null;
  cookieAttribution?: CampaignAttributionCookie | null;
  referrer?: string | null;
  sourcePage?: string | null;
}

/**
 * Resolves the active supported campaign from URL parameters, landing-page context,
 * and stored attribution cookies. Returns null for generic fallback.
 */
export function resolveCampaign(input: ResolveCampaignInput): CampaignContentConfig | null {
  const { searchParams, cookieAttribution, referrer, sourcePage } = input;

  // 1. Explicit URL campaign / framework / utm_campaign parameters
  if (searchParams) {
    const explicitCandidates = [
      searchParams.get("campaign"),
      searchParams.get("framework"),
      searchParams.get("utm_campaign"),
      searchParams.get("utm_content"),
      searchParams.get("utm_term"),
    ];
    for (const candidate of explicitCandidates) {
      const matched = matchCampaignByToken(candidate);
      if (matched) return matched;
    }

    // Explicit landing page / source query param
    const pathCandidates = [
      searchParams.get("lp"),
      searchParams.get("landing_page"),
      searchParams.get("source"),
    ];
    for (const pathCandidate of pathCandidates) {
      const matched = matchCampaignByPath(pathCandidate);
      if (matched) return matched;
    }
  }

  // 2. Source page or referrer path (same-origin landing page navigation)
  if (sourcePage) {
    const matched = matchCampaignByPath(sourcePage);
    if (matched) return matched;
  }

  if (referrer) {
    const matched = matchCampaignByPath(referrer);
    if (matched) return matched;
  }

  // 3. Stored attribution cookie (latest touch, then first touch)
  const checkAttributionTouch = (touch?: CampaignAttributionData | null): CampaignContentConfig | null => {
    if (!touch) return null;
    const byToken =
      matchCampaignByToken(touch.utm_campaign) ||
      matchCampaignByToken(touch.utm_content) ||
      matchCampaignByToken(touch.utm_term);
    if (byToken) return byToken;
    return matchCampaignByPath(touch.landing_page);
  };

  if (cookieAttribution) {
    const fromLatest = checkAttributionTouch(cookieAttribution);
    if (fromLatest) return fromLatest;

    const fromFirst = checkAttributionTouch(cookieAttribution.first_touch);
    if (fromFirst) return fromFirst;
  }

  return null;
}

/**
 * Returns true if the pathname is one of the known campaign landing pages (/lp/* or /frameworks/*).
 */
export function isCampaignLandingPath(pathname?: string | null): boolean {
  return Boolean(matchCampaignByPath(pathname));
}

/**
 * Extracts a persisted campaign name from a DemoRequest record (supporting
 * dedicated campaign_name field, message prefix, utm_campaign, or source_page).
 */
export function extractCampaignNameFromRecord(record: {
  campaign_name?: string | null;
  utm_campaign?: string | null;
  source_page?: string | null;
  message?: string | null;
}): string | null {
  if (record.campaign_name) {
    const matched = matchCampaignByToken(record.campaign_name);
    if (matched) return matched.name;
  }

  if (record.message) {
    const match = record.message.match(/(?:^|\|\s*)Campaign:\s*([^|\n]+)/i);
    if (match?.[1]) {
      const matched = matchCampaignByToken(match[1].trim());
      if (matched) return matched.name;
    }
  }

  const fromUtm = matchCampaignByToken(record.utm_campaign);
  if (fromUtm) return fromUtm.name;

  const fromSource = matchCampaignByPath(record.source_page);
  if (fromSource) return fromSource.name;

  return null;
}
