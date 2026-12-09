import React from "react";
import Image from "next/image";
import {
  Layers,
  Grid2x2Check,
  CalendarCheck,
  UserCheck,
  Building2,
} from "lucide-react";

export interface VerifiedCustomerLogo {
  id: string;
  companyName: string;
  logoUrl: string;
  alt: string;
}

export interface VerifiedCustomerTestimonial {
  id: string;
  fullName: string;
  designation: string;
  companyName: string;
  quote: string;
  complianceContext: string;
  photoUrl?: string;
}

export interface VerifiedCustomerMetric {
  code: string;
  label: string;
  value: string;
  detail: string;
}

interface CustomerProofSectionProps {
  framework: "SOC2" | "DPDP" | "ISO27001" | "ISO42001" | "GDPR" | "HIPAA";
  containerClassName?: string;
  /**
   * Verified assets supplied after explicit permission & written customer sign-off.
   * Leave empty in production until Marketing supplies verified assets.
   */
  verifiedLogos?: VerifiedCustomerLogo[];
  verifiedTestimonials?: VerifiedCustomerTestimonial[];
  verifiedMetrics?: VerifiedCustomerMetric[];
  /**
   * Internal layout previews ONLY. Strictly hidden in production (`NODE_ENV === "production"`).
   */
  showInternalPlaceholders?: boolean;
}

const VERIFIED_PLATFORM_CAPABILITIES = [
  {
    code: "06 FRAMEWORKS",
    title: "Multi-Standard Crosswalk",
    detail:
      "Map controls once across ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023, and HIPAA.",
    icon: Layers,
    accent: "text-[#b8451a] dark:text-[#f7d7b0]",
    bg: "bg-[#f7d7b0]/30 dark:bg-stone-800 border-[#f7d7b0] dark:border-stone-700",
  },
  {
    code: "5×5 MATRIX",
    title: "Asset-Linked Risk Scoring",
    detail:
      "Quantify inherent and residual Likelihood × Impact tied directly to in-scope assets.",
    icon: Grid2x2Check,
    accent: "text-[#006c4d] dark:text-[#ffec69]",
    bg: "bg-[#2e936f]/10 dark:bg-stone-800 border-[#2e936f]/25 dark:border-stone-700",
  },
  {
    code: "30 / 60 / 90D",
    title: "Rolling Test Cadences",
    detail:
      "Track scheduled access reviews, patch SLAs, and recovery checks by accountable owner.",
    icon: CalendarCheck,
    accent: "text-[#b8451a] dark:text-[#f7d7b0]",
    bg: "bg-[#fab60a]/20 dark:bg-stone-800 border-[#fab60a]/45 dark:border-stone-700",
  },
  {
    code: "HUMAN-IN-LOOP",
    title: "Advisory AI With Sign-Off",
    detail:
      "AI proposes candidate mappings; qualified compliance owners review and approve every record.",
    icon: UserCheck,
    accent: "text-[#006c4d] dark:text-[#ffec69]",
    bg: "bg-[#ffec69]/25 dark:bg-stone-800 border-[#fab60a]/45 dark:border-stone-700",
  },
];

const INTERNAL_LOGO_SLOTS = [
  { slot: "Logo Slot 01", label: "Pending Verified Indian SaaS Logo" },
  { slot: "Logo Slot 02", label: "Pending Verified Enterprise Logo" },
  { slot: "Logo Slot 03", label: "Pending Verified FinTech / BFSI Logo" },
  { slot: "Logo Slot 04", label: "Pending Verified Technology Partner" },
];

const INTERNAL_TESTIMONIAL_PREVIEWS: VerifiedCustomerTestimonial[] = [
  {
    id: "preview-1",
    fullName: "Vedant More",
    designation: "Design Example — Risk Operations Lead",
    companyName: "Pending Verified Customer",
    complianceContext: "SOC 2 Type II & ISO 27001 Crosswalk",
    quote:
      "[INTERNAL DESIGN PREVIEW ONLY — Unpublished pending verified quote, designation, and written customer sign-off.]",
  },
  {
    id: "preview-2",
    fullName: "Anupam Shrivastava",
    designation: "Design Example — Security & Compliance Lead",
    companyName: "Pending Verified Customer",
    complianceContext: "DPDP Act 2023 Readiness",
    quote:
      "[INTERNAL DESIGN PREVIEW ONLY — Unpublished pending verified quote, designation, and written customer sign-off.]",
  },
  {
    id: "preview-3",
    fullName: "Priya Nair",
    designation: "Design Example — Data Protection & Privacy Head",
    companyName: "Pending Verified Customer",
    complianceContext: "Vendor DPA & Safeguards Review",
    quote:
      "[INTERNAL DESIGN PREVIEW ONLY — Unpublished pending verified quote, designation, and written customer sign-off.]",
  },
];

/**
 * Customer Proof & Verified Platform Architecture Section.
 * Renders approved customer logos, testimonials, and metrics when provided by Marketing.
 * Falls back strictly to verified product capabilities in production (no fabricated social proof).
 */
export const CustomerProofSection: React.FC<CustomerProofSectionProps> = ({
  framework,
  containerClassName = "max-w-7xl",
  verifiedLogos = [],
  verifiedTestimonials = [],
  verifiedMetrics = [],
  showInternalPlaceholders = false,
}) => {
  const isDpdp = framework === "DPDP";
  const allowPreviewPlaceholders =
    process.env.NODE_ENV !== "production" && showInternalPlaceholders;

  const hasVerifiedLogos = verifiedLogos.length > 0;
  const hasVerifiedTestimonials = verifiedTestimonials.length > 0;
  const hasVerifiedMetrics = verifiedMetrics.length > 0;

  return (
    <section
      aria-label="Customer trust and verified platform capabilities"
      className={
        isDpdp
          ? "w-full py-10 border-y border-[#f7d7b0]/75 dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-950"
          : "w-full py-10 border-y border-stone-200 bg-white"
      }
    >
      <div className={`${containerClassName} mx-auto px-4 sm:px-6 lg:px-8 space-y-8`}>
        {/* Approved Verified Logos Row (Rendered in production only when Marketing supplies verified assets) */}
        {hasVerifiedLogos && (
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              Trusted by Verified Enterprise Compliance Teams
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-center">
              {verifiedLogos.slice(0, 4).map((logo) => (
                <div
                  key={logo.id}
                  className="h-14 flex items-center justify-start px-3 border-l border-stone-200 dark:border-stone-800"
                >
                  <Image
                    src={logo.logoUrl}
                    alt={logo.alt}
                    width={160}
                    height={40}
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section Header + Metrics OR Verified Platform Architecture Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-stone-200/90 dark:border-stone-800">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#2e936f] block">
              {hasVerifiedMetrics
                ? "Verified Customer Outcomes"
                : "Verified Platform Architecture"}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5">
              {hasVerifiedMetrics
                ? "Measurable GRC Readiness Across Enterprise Teams"
                : "Built Around Auditable Workflows, Zero Unverified Claims"}
            </h2>
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-300 max-w-md">
            {hasVerifiedMetrics
              ? "Figures reflect verified operational deployments across OMNiGRC customers."
              : "Documented OMNiGRC platform architecture. Customer logos and quantified case outcomes are published here only after formal verification."}
          </p>
        </div>

        {/* 4-Slot Reusable Verified Metrics OR Platform Capabilities Divider Rail */}
        {hasVerifiedMetrics ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800">
            {verifiedMetrics.slice(0, 4).map((metric) => (
              <div
                key={metric.code}
                className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 space-y-1.5"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
                  {metric.code}
                </span>
                <p className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                  {metric.value}
                </p>
                <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                  {metric.label}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800">
            {VERIFIED_PLATFORM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.code}
                  className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${cap.bg} ${cap.accent}`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] font-bold tracking-wider text-[#b8451a] dark:text-[#f7d7b0]">
                      {cap.code}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-stone-900 dark:text-white leading-snug">
                      {cap.title}
                    </h3>
                    <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Approved 3-Card Testimonials Layout (Rendered ONLY when verified Testimonials exist) */}
        {hasVerifiedTestimonials && (
          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedTestimonials.slice(0, 3).map((t) => (
              <article
                key={t.id}
                className="p-5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#2e936f] block">
                    {t.complianceContext}
                  </span>
                  <p className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed">
                    {t.quote}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center gap-3">
                  {t.photoUrl ? (
                    <Image
                      src={t.photoUrl}
                      alt={t.fullName}
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-full object-cover shrink-0 border border-stone-200 dark:border-stone-700"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[#f7d7b0]/40 dark:bg-stone-800 border border-[#f7d7b0] dark:border-stone-700 flex items-center justify-center font-mono text-xs font-bold text-stone-800 dark:text-stone-200 shrink-0">
                      {t.fullName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-stone-900 dark:text-white truncate">
                      {t.fullName}
                    </p>
                    <p className="text-[11px] text-stone-600 dark:text-stone-400 truncate">
                      {t.designation} • {t.companyName}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Internal Preview Placeholders: 4 Logo Slots + 3 Testimonial Cards (Strictly Disabled in Production) */}
        {allowPreviewPlaceholders && (
          <div
            data-internal-placeholder="true"
            className="rounded-xl border-2 border-dashed border-[#fab60a] bg-[#ffec69]/15 p-5 sm:p-6 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b8451a]">
                Internal Design Preview Only — Unpublished in Production
              </span>
              <span className="text-[11px] font-mono text-stone-700">
                4 Customer Logos + 3 Testimonials Staging Layout
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {INTERNAL_LOGO_SLOTS.map((item) => (
                <div
                  key={item.slot}
                  className="rounded-lg border border-dashed border-stone-300 bg-white/95 px-4 py-4 text-center space-y-1"
                >
                  <Building2
                    className="w-4 h-4 mx-auto text-stone-500"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[10px] font-bold uppercase text-[#b8451a]">
                    {item.slot}
                  </p>
                  <p className="text-xs text-stone-600">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {INTERNAL_TESTIMONIAL_PREVIEWS.map((t) => (
                <div
                  key={t.id}
                  className="rounded-lg border border-stone-200 bg-white p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006c4d] block">
                      {t.complianceContext}
                    </span>
                    <p className="text-xs italic text-stone-600 leading-relaxed">
                      {t.quote}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-stone-100 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center font-mono text-[11px] font-bold text-stone-700 shrink-0">
                      {t.fullName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-stone-900 truncate">
                        {t.fullName}
                      </p>
                      <p className="text-[11px] text-stone-600 truncate">
                        {t.designation} • {t.companyName}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
