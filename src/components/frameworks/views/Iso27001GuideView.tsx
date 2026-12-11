"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, FileCheck2, Shield } from "lucide-react";
import type { Framework } from "@/lib/frameworks";
import { FrameworkFaqAccordion } from "@/components/frameworks/FrameworkFaqAccordion";
import { FrameworkSharedFooter } from "@/components/frameworks/views/FrameworkSharedFooter";

type AnnexTheme = "ALL" | "A.5" | "A.6" | "A.7" | "A.8";
type TreatmentMode = "Mitigate" | "Accept" | "Transfer" | "Avoid";

interface SoaRow {
  id: string;
  theme: Exclude<AnnexTheme, "ALL">;
  controlTitle: string;
  linkedRisk: string;
  evidenceUri: string;
  treatments: Record<TreatmentMode, string>;
}

const SOA_ROWS: SoaRow[] = [
  {
    id: "A.5.19",
    theme: "A.5",
    controlTitle: "Information security in supplier relationships",
    linkedRisk: "Unvetted SaaS sub-processor holding production customer datasets",
    evidenceUri: "Sample: vendor-register/tier1-reviews",
    treatments: {
      Mitigate: "Enforce annual vendor questionnaire, contractual security addendum, and SOC 2 evidence pointer.",
      Accept: "Executive risk owner logs explicit exception with 90-day sunset review date.",
      Transfer: "Shift liability caps via negotiated MSA and verified cyber insurance schedules.",
      Avoid: "Disallow production tenant data from leaving isolated tier-1 processor list.",
    },
  },
  {
    id: "A.6.3",
    theme: "A.6",
    controlTitle: "Information security awareness, education and training",
    linkedRisk: "Phishing or misconfigured sharing exposing internal repositories",
    evidenceUri: "Sample: hr-ops/annual-security-training",
    treatments: {
      Mitigate: "Track onboarding + annual training acknowledgement percentages in owner queue.",
      Accept: "Restricted contractor exemption only for zero-credential physical visitors.",
      Transfer: "Delegated employer compliance certification inside staffing agency SLA.",
      Avoid: "Revoke staging/prod SSO provision until training attestation status is recorded complete.",
    },
  },
  {
    id: "A.7.4",
    theme: "A.7",
    controlTitle: "Physical security monitoring & working areas",
    linkedRisk: "Unauthorized badge access in managed office suites or colocation cages",
    evidenceUri: "Sample: facilities/badge-audit-q4",
    treatments: {
      Mitigate: "Retain quarterly colocation SOC 2/ISO certificate and visitor sign-in log links.",
      Accept: "Remote-only distributed team documented as not-applicable for owned server rooms.",
      Transfer: "Facility perimeter security governed under landlord managed-building lease SLA.",
      Avoid: "Eliminate on-premise servers entirely in favor of audited cloud hosting regions.",
    },
  },
  {
    id: "A.8.5",
    theme: "A.8",
    controlTitle: "Secure authentication, privileged access & MFA",
    linkedRisk: "Credential stuffing or stale administrative tokens across production infra",
    evidenceUri: "Sample: idp-governance/quarterly-review",
    treatments: {
      Mitigate: "Hardware-backed SSO/MFA enforcement + quarterly access recertification workflow.",
      Accept: "Temporary break-glass account exception requiring dual human approval & 24h expiry.",
      Transfer: "Managed identity federation delegated to audited enterprise IdP tenant.",
      Avoid: "Disable password-only SSH and static shared root credentials across all environments.",
    },
  },
];

const TREATMENT_MODES: { mode: TreatmentMode; desc: string }[] = [
  { mode: "Mitigate", desc: "Apply Annex A safeguards & track evidence" },
  { mode: "Accept", desc: "Document formal executive sign-off & expiry" },
  { mode: "Transfer", desc: "Share contractual risk via MSA / insurance" },
  { mode: "Avoid", desc: "Retire the underlying process or scope" },
];

export const Iso27001GuideView: React.FC<{ fw: Framework }> = ({ fw }) => {
  const [selectedAnnex, setSelectedAnnex] = useState<AnnexTheme>("ALL");
  const [treatmentMode, setTreatmentMode] = useState<TreatmentMode>("Mitigate");

  const visibleRows = SOA_ROWS.filter(
    (row) => selectedAnnex === "ALL" || row.theme === selectedAnnex
  );

  return (
    <div className="bg-white dark:bg-stone-950">
      {/* 1. ARCHITECTURAL BLUEPRINT HERO — Pure White + Peach #f7d7b0 + Orange #f15e1c */}
      <section
        aria-labelledby="fw-hero-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-10 lg:py-12 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0]">
              <Shield className="w-3.5 h-3.5 text-[#f15e1c]" aria-hidden="true" />
              <span>{fw.region}</span>
              <span aria-hidden="true">•</span>
              <span>Security Architecture Blueprint</span>
            </div>

            <h1
              id="fw-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.12]"
            >
              {fw.name} ISMS &amp;{" "}
              <span className="text-[#f15e1c]">Annex A Architecture</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl">
              {fw.desc}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {fw.citations.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-0.5 rounded-md bg-[#f7d7b0] dark:bg-stone-900 border border-[#f15e1c]/40 text-stone-900 dark:text-[#f7d7b0] font-mono text-xs font-bold"
                >
                  Annex {c}
                </span>
              ))}
              <span className="font-mono text-xs text-stone-600 dark:text-stone-400 pl-1">
                Clauses 4–10 + 93 Controls
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#b8451a] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm"
              >
                <span>Walk Through ISMS Workflow</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lp/iso-27001"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-stone-900 dark:text-white bg-[#f7d7b0]/40 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-700 hover:border-[#f15e1c] transition-colors text-xs sm:text-sm"
              >
                <span>ISO 27001 Solution Overview</span>
              </Link>
            </div>
          </div>

          {/* Right: Proportional Annex A 93-Control Mosaic SVG */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#f7d7b0] dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-900 p-4 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-400 pb-3">
                <span>Annex A Control Distribution (n = 93)</span>
                <span className="text-[#b8451a] dark:text-[#f7d7b0]">SoA Architecture</span>
              </div>
              <svg
                style={{ direction: "ltr" }}
                viewBox="0 0 500 248"
                role="img"
                aria-label="Architectural proportional block diagram of ISO 27001 Annex A showing A.5 Organizational 37, A.6 People 8, A.7 Physical 14, and A.8 Technological 34 linked to Statement of Applicability"
                className="w-full h-auto"
              >
                <line x1="0" y1="168" x2="500" y2="168" stroke="#f7d7b0" strokeWidth="1" strokeDasharray="3 3" />

                <rect x="8" y="10" width="192" height="128" rx="8" fill="#ffffff" stroke="#f15e1c" strokeWidth="2" />
                <rect x="8" y="10" width="192" height="28" rx="8" fill="#f7d7b0" />
                <text x="18" y="29" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">A.5 ORGANIZATIONAL</text>
                <text x="18" y="68" fill="#1c1917" fontSize="28" fontWeight="900">37</text>
                <text x="56" y="68" fill="#57534e" fontSize="10.5" fontWeight="600">controls</text>
                <foreignObject x="18" y="80" width="174" height="52">
                  <div className="text-[10px] leading-tight text-stone-600 font-medium">
                    Policies, roles, supplier governance &amp; asset registers
                  </div>
                </foreignObject>

                <rect x="208" y="10" width="96" height="58" rx="8" fill="#ffffff" stroke="#f15e1c" strokeWidth="1.75" />
                <text x="216" y="30" fill="#b8451a" fontSize="9.5" fontWeight="800" fontFamily="monospace">A.6 PEOPLE</text>
                <text x="216" y="54" fill="#1c1917" fontSize="18" fontWeight="900">8</text>
                <text x="232" y="53" fill="#57534e" fontSize="9.5">training</text>

                <rect x="208" y="76" width="96" height="62" rx="8" fill="#f7d7b0" fillOpacity="0.25" stroke="#f15e1c" strokeWidth="1.75" />
                <text x="216" y="96" fill="#b8451a" fontSize="9.5" fontWeight="800" fontFamily="monospace">A.7 PHYSICAL</text>
                <text x="216" y="122" fill="#1c1917" fontSize="18" fontWeight="900">14</text>
                <text x="242" y="121" fill="#57534e" fontSize="9.5">facility</text>

                <rect x="312" y="10" width="180" height="128" rx="8" fill="#f7d7b0" fillOpacity="0.45" stroke="#f15e1c" strokeWidth="2" />
                <rect x="312" y="10" width="180" height="28" rx="8" fill="#f15e1c" />
                <text x="322" y="29" fill="#1c1917" fontSize="10" fontWeight="900" fontFamily="monospace">A.8 TECHNOLOGICAL</text>
                <text x="322" y="68" fill="#1c1917" fontSize="28" fontWeight="900">34</text>
                <text x="362" y="68" fill="#44403c" fontSize="10.5" fontWeight="600">controls</text>
                <foreignObject x="322" y="80" width="162" height="52">
                  <div className="text-[10px] leading-tight text-stone-700 font-medium">
                    IAM, cryptography, malware, logging &amp; secure SDLC
                  </div>
                </foreignObject>

                <line x1="104" y1="138" x2="104" y2="178" stroke="#f15e1c" strokeWidth="1.75" />
                <line x1="256" y1="138" x2="256" y2="178" stroke="#f15e1c" strokeWidth="1.75" />
                <line x1="402" y1="138" x2="402" y2="178" stroke="#f15e1c" strokeWidth="1.75" />

                <rect x="8" y="178" width="484" height="60" rx="10" fill="#ffffff" stroke="#f15e1c" strokeWidth="2" />
                <text x="22" y="198" fill="#b8451a" fontSize="9.5" fontWeight="800" fontFamily="monospace">
                  LIVE STATEMENT OF APPLICABILITY (SoA) WORKSPACE
                </text>
                <foreignObject x="22" y="204" width="456" height="30">
                  <div className="text-[10.5px] leading-tight font-semibold text-stone-900">
                    Policy Baselines + 5×5 Risk Treatment Decisions + Evidence Reference Pointers
                  </div>
                </foreignObject>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THREE-COLUMN ENGINEERING INDEX BAR */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-10 sm:py-12 border-b border-stone-200 dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-900/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-[#f7d7b0] dark:divide-stone-800">
          <div className="lg:col-span-4 lg:pr-6 space-y-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a]">
              01 • ISMS Definition
            </span>
            <h2 className="text-xl font-extrabold text-stone-900 dark:text-white">
              Risk-Based Governance Scope
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {fw.whatItIs}
            </p>
          </div>

          <div className="lg:col-span-4 pt-6 lg:pt-0 lg:px-6 space-y-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a]">
              02 • Who Needs ISO 27001
            </span>
            <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
              Enterprise Applicability
            </h3>
            <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
              {fw.applicability.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 pt-6 lg:pt-0 lg:pl-6 space-y-2.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a]">
              03 • Operational Workflow
            </span>
            <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
              Single Control Register
            </h3>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {fw.omniWorkflow}
            </p>
            <div className="pt-1 font-mono text-[11px] font-bold text-[#b8451a]">
              All risk treatments require human approval before SoA export.
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CENTERPIECE: STATEMENT OF APPLICABILITY SIMULATOR */}
      <section
        aria-labelledby="iso27001-soa-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="space-y-7">
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                Interactive Workflow Simulation (Illustrative Sample Entries)
              </span>
              <h2
                id="iso27001-soa-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Statement of Applicability &amp; Risk Treatment Simulator
              </h2>
            </div>

            <div role="group" aria-label="Filter Annex A themes" className="flex flex-wrap gap-2">
              {(["ALL", "A.5", "A.6", "A.7", "A.8"] as AnnexTheme[]).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setSelectedAnnex(theme)}
                  aria-pressed={selectedAnnex === theme}
                  className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                    selectedAnnex === theme
                      ? "bg-[#b8451a] text-white"
                      : "bg-[#f7d7b0]/30 dark:bg-stone-900 text-stone-800 dark:text-stone-200 border border-[#f7d7b0] dark:border-stone-700 hover:border-[#f15e1c]"
                  }`}
                >
                  {theme === "ALL" ? "All Themes (93)" : theme}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {TREATMENT_MODES.map((t) => {
              const active = treatmentMode === t.mode;
              return (
                <button
                  key={t.mode}
                  type="button"
                  onClick={() => setTreatmentMode(t.mode)}
                  aria-pressed={active}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? "bg-[#f7d7b0]/75 border-[#f15e1c] shadow-xs"
                      : "bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-[#f15e1c]"
                  }`}
                >
                  <div className={`font-mono text-xs font-extrabold uppercase ${active ? "text-stone-900" : "text-[#b8451a]"} dark:text-[#f7d7b0]`}>
                    Treatment: {t.mode}
                  </div>
                  <div className="text-xs text-stone-700 dark:text-stone-300 mt-1">
                    {t.desc}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto border-y border-stone-200 dark:border-stone-800">
            <table className="w-full min-w-[740px] text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-[#f7d7b0] dark:border-stone-700 font-mono text-[11px] uppercase tracking-wider text-stone-700 dark:text-stone-300 bg-[#f7d7b0]/25 dark:bg-stone-900">
                  <th className="py-3.5 px-3">Annex ID</th>
                  <th className="py-3.5 px-3">Control Objective</th>
                  <th className="py-3.5 px-3">Illustrative Risk Scenario</th>
                  <th className="py-3.5 px-3">Simulated &ldquo;{treatmentMode}&rdquo; Action</th>
                  <th className="py-3.5 px-3">Sample Evidence Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                {visibleRows.map((row) => (
                  <tr key={row.id} className="align-top">
                    <td className="py-4 px-3 font-mono font-extrabold text-[#b8451a] whitespace-nowrap">
                      {row.id}
                    </td>
                    <td className="py-4 px-3 font-bold text-stone-900 dark:text-white">
                      {row.controlTitle}
                    </td>
                    <td className="py-4 px-3 text-stone-700 dark:text-stone-300">
                      {row.linkedRisk}
                    </td>
                    <td className="py-4 px-3 font-medium text-stone-900 dark:text-stone-100 bg-[#f7d7b0]/15 dark:bg-stone-900/50">
                      {row.treatments[treatmentMode]}
                    </td>
                    <td className="py-4 px-3 font-mono text-[11px] text-stone-600 dark:text-stone-400 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <FileCheck2 className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
                        {row.evidenceUri}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. CLAUSES 4-10 PDCA SVG LOOP + IMPLEMENTATION PATH */}
      <section
        aria-labelledby="iso27001-pdca-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-900/30"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <svg
              viewBox="0 0 320 320"
              role="img"
              aria-label="Continuous PDCA Clauses 4 through 10 loop for ISO 27001 ISMS improvement"
              className="w-full max-w-[300px] h-auto"
            >
              <circle cx="160" cy="160" r="118" fill="#ffffff" stroke="#f7d7b0" strokeWidth="2" />
              <path d="M160 42 A118 118 0 0 1 278 160" fill="none" stroke="#f15e1c" strokeWidth="6" strokeLinecap="round" />
              <path d="M278 160 A118 118 0 0 1 160 278" fill="none" stroke="#f7d7b0" strokeWidth="6" strokeLinecap="round" />
              <path d="M160 278 A118 118 0 0 1 42 160" fill="none" stroke="#2e936f" strokeWidth="6" strokeLinecap="round" />
              <path d="M42 160 A118 118 0 0 1 160 42" fill="none" stroke="#fab60a" strokeWidth="6" strokeLinecap="round" />

              <circle cx="160" cy="160" r="46" fill="#f7d7b0" fillOpacity="0.35" stroke="#f15e1c" strokeWidth="1.5" />
              <text x="160" y="156" textAnchor="middle" fill="#1c1917" fontSize="12" fontWeight="800">Clauses</text>
              <text x="160" y="172" textAnchor="middle" fill="#b8451a" fontSize="13" fontWeight="900" fontFamily="monospace">4 – 10</text>

              <rect x="195" y="55" width="90" height="36" rx="8" fill="#ffffff" stroke="#f15e1c" strokeWidth="1.5" />
              <text x="240" y="72" textAnchor="middle" fill="#b8451a" fontSize="10" fontWeight="800" fontFamily="monospace">PLAN</text>
              <text x="240" y="84" textAnchor="middle" fill="#44403c" fontSize="9.5">Clauses 4–6</text>

              <rect x="195" y="226" width="90" height="36" rx="8" fill="#ffffff" stroke="#f7d7b0" strokeWidth="2" />
              <text x="240" y="243" textAnchor="middle" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">DO</text>
              <text x="240" y="255" textAnchor="middle" fill="#44403c" fontSize="9.5">Clauses 7–8</text>

              <rect x="35" y="226" width="90" height="36" rx="8" fill="#ffffff" stroke="#2e936f" strokeWidth="1.5" />
              <text x="80" y="243" textAnchor="middle" fill="#006c4d" fontSize="10" fontWeight="800" fontFamily="monospace">CHECK</text>
              <text x="80" y="255" textAnchor="middle" fill="#44403c" fontSize="9.5">Clause 9 Audit</text>

              <rect x="35" y="55" width="90" height="36" rx="8" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.5" />
              <text x="80" y="72" textAnchor="middle" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">ACT</text>
              <text x="80" y="84" textAnchor="middle" fill="#44403c" fontSize="9.5">Clause 10 CAPA</text>
            </svg>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                Continuous ISMS Operating Sequence
              </span>
              <h2
                id="iso27001-pdca-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Four-Stage Implementation &amp; Surveillance Cycle
              </h2>
            </div>

            <div className="divide-y divide-[#f7d7b0] dark:divide-stone-800 border-y border-[#f7d7b0] dark:border-stone-800">
              {fw.implementationPath.map((step) => (
                <div key={step.step} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs font-extrabold text-[#b8451a]">
                    PHASE {step.step}
                  </span>
                  <div className="sm:col-span-10 space-y-1">
                    <h3 className="text-base font-bold text-stone-900 dark:text-white">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PITFALLS & OPERATIONAL SUPPORT */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <span className="font-mono text-xs font-bold uppercase text-[#b8451a] block">
              Audit Readiness Risks
            </span>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {fw.commonMistakes.map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <span className="font-mono text-xs font-bold uppercase text-[#b8451a] block">
              OMNiGRC Safeguard Controls
            </span>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
              {fw.omniSupportPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FrameworkFaqAccordion frameworkName={fw.name} faqs={fw.faqs} tone="iso27001" />

      <FrameworkSharedFooter
        fw={fw}
        ctaAccentBg="bg-[#b8451a] hover:opacity-90"
        eyebrowColor="text-[#b8451a] dark:text-[#f7d7b0]"
        extraTruthNote="Accredited ISO 27001 certification requires external audit by an independent certification body."
        lpHref="/lp/iso-27001"
        lpLabel="ISO 27001 Walkthrough LP"
      />
    </div>
  );
};
