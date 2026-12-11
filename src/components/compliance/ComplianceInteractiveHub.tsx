"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/i18n/context";
import {
  ArrowRight,
  BookOpen,
  ShieldCheck,
  Cpu,
  Lock,
  Globe,
  FileCheck2,
  HeartPulse,
  CheckCircle2,
} from "lucide-react";

export interface ComplianceFrameworkItem {
  code: string;
  title: string;
  subtitle: string;
  jurisdiction: string;
  category: "Security" | "AI Governance" | "Data Privacy" | "Healthcare";
  lpHref: string;
  guideHref: string;
  illustrationSrc: string;
  illustrationAlt: string;
  cardGlowClass: string;
  cardDescription: string;
  dominantTone: {
    pill: string;
    border: string;
    accentText: string;
    surface: string;
    button: string;
  };
  coreClauses: string[];
  sharedCrosswalk: string[];
  outcomeStatement: string;
}

export const COMPLIANCE_FRAMEWORK_ITEMS: ComplianceFrameworkItem[] = [
  {
    code: "ISO 27001",
    title: "ISO/IEC 27001:2022",
    subtitle: "Information Security Management System (ISMS)",
    jurisdiction: "Global Enterprise Standard",
    category: "Security",
    lpHref: "/lp/iso-27001",
    guideHref: "/frameworks/iso-27001",
    illustrationSrc: "/images/compliance/iso27001-3d.png",
    illustrationAlt: "3D orange and gold security shield with padlock for ISO/IEC 27001",
    cardGlowClass: "bg-[#f7d7b0]/45",
    cardDescription:
      "Connect risk register treatments directly to Annex A justification and internal audit readiness.",
    dominantTone: {
      pill: "bg-[#f7d7b0]/45 border-[#f7d7b0] text-stone-900",
      border: "border-[#f7d7b0]",
      accentText: "text-[#b8451a]",
      surface: "bg-[#f7d7b0]/16",
      button: "bg-[#b8451a] hover:bg-[#9c3914] text-white",
    },
    coreClauses: [
      "Clauses 4–10 ISMS Governance",
      "93 Annex A Controls (4 Themes)",
      "Statement of Applicability (SoA)",
    ],
    sharedCrosswalk: ["SOC 2 CC6–CC8", "GDPR Art. 32", "ISO 42001 Clauses 4–10"],
    outcomeStatement:
      "Connect risk register treatments directly to Annex A justification and internal audit readiness.",
  },
  {
    code: "ISO 42001",
    title: "ISO/IEC 42001:2023",
    subtitle: "Artificial Intelligence Management System (AIMS)",
    jurisdiction: "Global AI Governance Standard",
    category: "AI Governance",
    lpHref: "/lp/iso-42001",
    guideHref: "/frameworks/iso-42001",
    illustrationSrc: "/images/compliance/iso42001-3d.png",
    illustrationAlt: "3D golden-yellow and orange AI microchip processor for ISO/IEC 42001",
    cardGlowClass: "bg-[#ffec69]/50",
    cardDescription:
      "Establish human-ratified AI oversight, ethical impact reviews, and third-party model accountability.",
    dominantTone: {
      pill: "bg-[#ffec69]/55 border-[#fab60a] text-stone-900",
      border: "border-[#fab60a]",
      accentText: "text-[#b8451a]",
      surface: "bg-[#ffec69]/18",
      button: "bg-[#b8451a] hover:bg-[#9c3914] text-white",
    },
    coreClauses: [
      "Annex A.4 AI System & Vendor Scope",
      "Annex A.5 Impact & Bias Evaluations",
      "Annex A.7 Provenance & A.9 Human Oversight",
    ],
    sharedCrosswalk: ["ISO 27001 Security Baseline", "GDPR Art. 22 & 35"],
    outcomeStatement:
      "Establish human-ratified AI oversight, ethical impact reviews, and third-party model supplier accountability.",
  },
  {
    code: "SOC 2",
    title: "AICPA SOC 2 Type I & Type II",
    subtitle: "Trust Services Criteria & CPA Audit Readiness",
    jurisdiction: "North America & Global SaaS",
    category: "Security",
    lpHref: "/lp/soc-2",
    guideHref: "/frameworks/soc-2",
    illustrationSrc: "/images/compliance/soc2-3d.png",
    illustrationAlt: "3D white cloud with emerald-green security padlock for AICPA SOC 2",
    cardGlowClass: "bg-[#2e936f]/15",
    cardDescription:
      "Track multi-month observation evidence continuously and share clean, scoped workpapers with your CPA firm.",
    dominantTone: {
      pill: "bg-[#2e936f]/12 border-[#2e936f]/40 text-[#006c4d]",
      border: "border-[#2e936f]/45",
      accentText: "text-[#006c4d]",
      surface: "bg-[#2e936f]/6",
      button: "bg-[#006c4d] hover:bg-[#00553c] text-white",
    },
    coreClauses: [
      "CC1–CC9 Common Criteria Core",
      "Availability, Confidentiality & Processing Integrity",
      "30 / 60 / 90-Day Sampling Cadence",
    ],
    sharedCrosswalk: ["ISO 27001 Annex A.8", "HIPAA §164.312 Technical Safeguards"],
    outcomeStatement:
      "Track multi-month observation evidence continuously and share clean, scoped workpapers with your CPA firm.",
  },
  {
    code: "GDPR",
    title: "EU & UK GDPR",
    subtitle: "General Data Protection Regulation",
    jurisdiction: "European Economic Area & UK",
    category: "Data Privacy",
    lpHref: "/lp/gdpr",
    guideHref: "/frameworks/gdpr",
    illustrationSrc: "/images/compliance/gdpr-3d.png",
    illustrationAlt: "3D emerald-green shield with golden star ring for EU and UK GDPR",
    cardGlowClass: "bg-[#f7d7b0]/40",
    cardDescription:
      "Keep lawful basis records, sub-processor DPAs, and counsel-gated Art. 33 breach timelines unified.",
    dominantTone: {
      pill: "bg-[#f7d7b0]/40 border-[#2e936f]/40 text-stone-900",
      border: "border-[#f7d7b0]",
      accentText: "text-[#006c4d]",
      surface: "bg-[#f7d7b0]/14",
      button: "bg-[#b8451a] hover:bg-[#9c3914] text-white",
    },
    coreClauses: [
      "Article 30 Controller & Processor RoPA",
      "Article 28 DPA & Art. 44–49 SCCs",
      "Article 35 DPIAs & Art. 33 Breach Triage",
    ],
    sharedCrosswalk: ["DPDP Sec. 8(5) Safeguards", "ISO 27001 Asset Inventory"],
    outcomeStatement:
      "Keep lawful basis records, sub-processor DPAs, and counsel-gated Art. 33 breach timelines unified.",
  },
  {
    code: "DPDP",
    title: "India DPDP Act 2023",
    subtitle: "Digital Personal Data Protection Act",
    jurisdiction: "India Statutory Framework",
    category: "Data Privacy",
    lpHref: "/lp/dpdp-compliance",
    guideHref: "/frameworks/dpdp",
    illustrationSrc: "/images/compliance/dpdp-3d.png",
    illustrationAlt: "3D statutory document with golden Ashoka seal for India DPDP Act 2023",
    cardGlowClass: "bg-[#f7d7b0]/45",
    cardDescription:
      "Align Data Fiduciary accountability, Consent Manager readiness, and Significant Data Fiduciary reviews.",
    dominantTone: {
      pill: "bg-[#f7d7b0]/55 border-[#f15e1c]/45 text-stone-900",
      border: "border-[#f15e1c]/45",
      accentText: "text-[#b8451a]",
      surface: "bg-[#f7d7b0]/20",
      button: "bg-[#b8451a] hover:bg-[#9c3914] text-white",
    },
    coreClauses: [
      "Sections 5–6 Consent & Itemised Notice",
      "Sections 11–13 Data Principal Rights",
      "Section 8 Safeguards, Processors & Breach",
    ],
    sharedCrosswalk: ["GDPR Art. 15–22 Rights", "ISO 27001 Sec. 8(5) Controls"],
    outcomeStatement:
      "Align Data Fiduciary accountability, Consent Manager readiness, and Significant Data Fiduciary reviews.",
  },
  {
    code: "HIPAA",
    title: "HIPAA Security & Privacy Rules",
    subtitle: "45 CFR Parts 160 & 164 Healthcare Safeguards",
    jurisdiction: "US Healthcare & Business Associates",
    category: "Healthcare",
    lpHref: "/lp/hipaa",
    guideHref: "/frameworks/hipaa",
    illustrationSrc: "/images/compliance/hipaa-3d.png",
    illustrationAlt: "3D clinical health folder with yellow cross badge and green stethoscope for HIPAA",
    cardGlowClass: "bg-[#ffec69]/45",
    cardDescription:
      "Demonstrate continuous ePHI defense layers and Business Associate readiness without storing patient PHI.",
    dominantTone: {
      pill: "bg-[#2e936f]/12 border-[#2e936f]/35 text-[#006c4d]",
      border: "border-[#2e936f]/40",
      accentText: "text-[#006c4d]",
      surface: "bg-[#2e936f]/6",
      button: "bg-[#006c4d] hover:bg-[#00553c] text-white",
    },
    coreClauses: [
      "§164.308(a)(1) Periodic Risk Analysis",
      "§164.310 Physical & §164.312 Technical Layers",
      "§164.314 BAA Vendor Register",
    ],
    sharedCrosswalk: ["SOC 2 Availability & Access", "ISO 27001 Asset Security"],
    outcomeStatement:
      "Demonstrate continuous ePHI defense layers and Business Associate readiness without storing patient PHI.",
  },
];

const FRAMEWORK_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "ISO 27001": ShieldCheck,
  "ISO 42001": Cpu,
  "SOC 2": Lock,
  GDPR: Globe,
  DPDP: FileCheck2,
  HIPAA: HeartPulse,
};

/**
 * Interactive 6-Framework selector & directory linking directly to every dedicated /lp/* landing page
 * and /frameworks/* technical reference guide.
 */
export const ComplianceInteractiveHub: React.FC = () => {
  const { t, tPhrase, isRtl } = useI18n();
  const [selectedCode, setSelectedCode] = useState<string>("ISO 27001");
  const active =
    COMPLIANCE_FRAMEWORK_ITEMS.find((item) => item.code === selectedCode) ||
    COMPLIANCE_FRAMEWORK_ITEMS[0];
  const ActiveIcon = FRAMEWORK_ICONS[active.code] || ShieldCheck;

  return (
    <section
      aria-labelledby="compliance-selector-heading"
      className="w-full py-12 bg-white border-b border-stone-200"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Interactive Spotlight Selector */}
        <div className="space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                Supported Frameworks
              </span>
              <h2
                id="compliance-selector-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
              >
                Explore Each Standard&rsquo;s Architecture &amp; Dedicated Page
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md">
              Select a standard to inspect how controls reuse evidence—then open its dedicated product landing page or technical guide.
            </p>
          </div>

          {/* 6 Framework Selector Tabs */}
          <div
            role="tablist"
            aria-label="Choose compliance framework"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
          >
            {COMPLIANCE_FRAMEWORK_ITEMS.map((item) => {
              const Icon = FRAMEWORK_ICONS[item.code] || ShieldCheck;
              const isSelected = item.code === active.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCode(item.code)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? `${item.dominantTone.surface} ${item.dominantTone.border} shadow-xs`
                      : "bg-stone-50/70 border-stone-200 hover:bg-white hover:border-stone-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500">
                      {item.category}
                    </span>
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? item.dominantTone.accentText : "text-stone-400"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-sm font-extrabold text-stone-900 block">
                    {item.code}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Framework Spotlight Panel */}
          <div
            role="tabpanel"
            aria-label={`${active.title} details`}
            className={`rounded-2xl border p-6 sm:p-8 ${active.dominantTone.border} ${active.dominantTone.surface}`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-[11px] font-bold ${active.dominantTone.pill}`}
                  >
                    <ActiveIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    {active.jurisdiction}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-stone-600">
                    {active.subtitle}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                  {active.title}
                </h3>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  {active.outcomeStatement}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={active.lpHref}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors ${active.dominantTone.button}`}
                  >
                    Open {active.code} Landing Page
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={active.guideHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-300 hover:border-stone-500 text-sm font-bold text-stone-800 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-stone-600" aria-hidden="true" />
                    Technical Guide
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
                <div className="rounded-xl bg-white border border-stone-200 p-4 space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a] block">
                    Core Regulatory Scope in OMNiGRC
                  </span>
                  <ul className="space-y-1.5">
                    {active.coreClauses.map((clause) => (
                      <li
                        key={clause}
                        className="text-xs font-semibold text-stone-800 flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4d] shrink-0" aria-hidden="true" />
                        <span>{clause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white border border-stone-200 p-4 space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006c4d] block">
                    Cross-Mapped Evidence Reuse
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {active.sharedCrosswalk.map((linkItem) => (
                      <span
                        key={linkItem}
                        className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 font-mono text-[10px] font-bold text-stone-800"
                      >
                        {linkItem}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Row x 2-Column Dedicated Compliance Framework Cards Grid */}
        <div
          data-testid="all-6-compliance-section"
          className="pt-8 border-t border-stone-200 space-y-7"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                All 6 Dedicated{" "}
                <span className="text-[#f15e1c]">Compliance Pages</span>
              </h3>
              <p className="text-sm text-stone-600 mt-1">
                Explore framework-specific guidance, controls, and implementation resources.
              </p>
              <div className="w-9 h-[3px] bg-[#f15e1c] rounded-full mt-3" aria-hidden="true" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffec69]/75 border border-[#fab60a]/60 text-xs font-bold text-stone-900 self-start md:self-auto shrink-0">
              <BookOpen className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
              <span>{tPhrase("Direct Walkthrough & Reference Access")}</span>
              <ArrowRight className={`w-3.5 h-3.5 text-stone-700 ${isRtl ? "rtl-mirror" : ""}`} aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPLIANCE_FRAMEWORK_ITEMS.map((item) => {
              const Icon = FRAMEWORK_ICONS[item.code] || ShieldCheck;
              return (
                <article
                  key={item.code}
                  className="group relative overflow-hidden rounded-[22px] bg-white border border-[#f7d7b0]/75 p-4 sm:p-5 lg:p-6 shadow-[0_14px_34px_-14px_rgba(241,94,28,0.16)] hover:shadow-[0_18px_40px_-14px_rgba(241,94,28,0.24)] hover:border-[#f15e1c]/45 transition-all"
                >
                  {/* Subtle top-right pastel wash behind the 3D illustration */}
                  <div
                    className={`pointer-events-none absolute -right-8 -top-8 w-56 h-56 rounded-full blur-2xl opacity-75 ${item.cardGlowClass}`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3 sm:gap-4 xl:gap-5 h-full">
                    <div className="flex items-start gap-3 lg:gap-3.5 min-w-0 flex-1 h-full">
                      <span
                        className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${item.dominantTone.pill}`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>

                      <div className="min-w-0 flex-1 flex flex-col justify-between h-full">
                        <div>
                          <h4 className="text-base xl:text-lg font-extrabold text-stone-900 leading-snug">
                            {tPhrase(item.title)}
                          </h4>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 mt-0.5 block">
                            {tPhrase(item.jurisdiction)}
                          </span>
                          <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed mt-2">
                            {tPhrase(item.cardDescription)}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-2">
                          <Link
                            href={item.lpHref}
                            className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-xl bg-[#b8451a] hover:bg-[#9c3914] text-white text-xs font-bold shadow-xs transition-colors whitespace-nowrap"
                          >
                            <span>{tPhrase(`Explore ${item.code} Page`)}</span>
                            <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? "rtl-mirror" : ""}`} aria-hidden="true" />
                          </Link>
                          <Link
                            href={item.guideHref}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006c4d] hover:underline whitespace-nowrap"
                          >
                            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t("common.guide")}</span>
                          </Link>
                        </div>
                      </div>
                    </div>

                    <div className="w-20 h-20 sm:w-22 sm:h-22 lg:w-32 lg:h-32 xl:w-36 xl:h-36 shrink-0 flex items-center justify-center">
                      <Image
                        src={item.illustrationSrc}
                        alt={item.illustrationAlt}
                        width={520}
                        height={520}
                        sizes="(max-width: 1024px) 88px, 144px"
                        className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(247,215,176,0.45)] transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
