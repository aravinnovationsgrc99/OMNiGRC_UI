"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, FileText, Scale } from "lucide-react";
import type { Framework } from "@/lib/frameworks";
import { FrameworkFaqAccordion } from "@/components/frameworks/FrameworkFaqAccordion";
import { FrameworkSharedFooter } from "@/components/frameworks/views/FrameworkSharedFooter";

type GdprRole = "Data Controller" | "Data Processor";
type DpiaTriggerKey = "cross_border" | "automated_profiling" | "special_category";

const DPIA_TRIGGERS: Record<
  DpiaTriggerKey,
  {
    label: string;
    article: string;
    safeguard: string;
    escalateNote: string;
  }
> = {
  cross_border: {
    label: "Cross-Border SCC Transfer",
    article: "Articles 44–49",
    safeguard: "Standard Contractual Clauses (SCCs) + Transfer Impact Assessment + encryption keys held under policy.",
    escalateNote: "Verify adequacy decision or executed SCC addendum in Vendor Register with legal counsel before sync.",
  },
  automated_profiling: {
    label: "Automated Profiling / Scoring",
    article: "Article 22 & Art. 35(3)(a)",
    safeguard: "Document meaningful human intervention capability, logic transparency notice, and DPIA sign-off.",
    escalateNote: "Requires Article 35 DPIA record reviewed by DPO and legal counsel prior to rollout.",
  },
  special_category: {
    label: "Large-Scale / Article 9 Data",
    article: "Articles 9 & 35(3)(b)",
    safeguard: "Explicit consent ledger or statutory exception documentation + strict pseudonymization & RBAC boundaries.",
    escalateNote: "Escalates Article 32 encryption audit frequency & counsel-led 72-hour Article 33 incident runbook.",
  },
};

export const GdprGuideView: React.FC<{ fw: Framework }> = ({ fw }) => {
  const [role, setRole] = useState<GdprRole>("Data Controller");
  const [triggerKey, setTriggerKey] = useState<DpiaTriggerKey>("cross_border");
  const trigger = DPIA_TRIGGERS[triggerKey];

  return (
    <div className="bg-white dark:bg-stone-950">
      {/* 1. EDITORIAL PRIVACY MANIFESTO HERO — White + Peach #f7d7b0 + Subtle Green #2e936f */}
      <section
        aria-labelledby="fw-hero-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 border-b border-[#f7d7b0] dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#f7d7b0]">
              <Scale className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
              <span>{fw.region} • Data Protection Lifecycle</span>
            </div>

            <h1
              id="fw-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.09]"
            >
              {fw.name}{" "}
              <span className="text-[#2e936f]">Accountability &amp; Article 30–35 Flow</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-xl">
              {fw.desc}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {fw.citations.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-0.5 rounded-full bg-[#f7d7b0]/45 dark:bg-stone-900 border border-[#f7d7b0] text-stone-900 dark:text-[#f7d7b0] font-mono text-xs font-bold"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#006c4d] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm"
              >
                <span>Walk Through RoPA &amp; DPIA Workflows</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/frameworks"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-stone-900 dark:text-white bg-[#f7d7b0]/30 dark:bg-stone-900 border border-[#f7d7b0] hover:border-[#2e936f] transition-colors text-xs sm:text-sm"
              >
                <span>All Privacy &amp; Security Standards</span>
              </Link>
            </div>
          </div>

          {/* Right: Curved Organic RoPA Data Lifecycle Topology SVG */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#f7d7b0]/20 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-800 p-4 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-400 pb-3">
                <span>Continuous Personal Data Lifecycle</span>
                <span className="text-[#006c4d] dark:text-[#f7d7b0]">Art. 5 • 30 • 32 • 35</span>
              </div>
              <svg
                viewBox="0 0 480 230"
                role="img"
                aria-label="Curved GDPR personal data lifecycle topology from lawful collection through Article 30 RoPA inventory, Article 32 security measures, and Article 35 DPIA and Data Subject Rights"
                className="w-full h-auto"
              >
                <path
                  d="M42 158 C120 44, 210 202, 290 76 C345 14, 400 132, 438 112"
                  fill="none"
                  stroke="#f7d7b0"
                  strokeWidth="9"
                  strokeOpacity="0.65"
                  strokeLinecap="round"
                />
                <path
                  d="M42 158 C120 44, 210 202, 290 76 C345 14, 400 132, 438 112"
                  fill="none"
                  stroke="#2e936f"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                <circle cx="48" cy="150" r="10" fill="#ffffff" stroke="#2e936f" strokeWidth="3" />
                <rect x="12" y="170" width="110" height="44" rx="8" fill="#ffffff" stroke="#f7d7b0" strokeWidth="1.5" />
                <text x="22" y="188" fill="#006c4d" fontSize="9.5" fontWeight="800" fontFamily="monospace">ART. 6 BASIS</text>
                <text x="22" y="203" fill="#1c1917" fontSize="11" fontWeight="700">Purpose Intake</text>

                <circle cx="152" cy="96" r="10" fill="#f7d7b0" stroke="#2e936f" strokeWidth="3" />
                <rect x="108" y="26" width="128" height="48" rx="8" fill="#ffffff" stroke="#2e936f" strokeWidth="1.75" />
                <text x="118" y="45" fill="#006c4d" fontSize="9.5" fontWeight="800" fontFamily="monospace">ART. 30 ROPA</text>
                <text x="118" y="61" fill="#1c1917" fontSize="11" fontWeight="700">Processing Registry</text>

                <circle cx="288" cy="78" r="10" fill="#2e936f" stroke="#ffffff" strokeWidth="2.5" />
                <rect x="234" y="126" width="136" height="50" rx="8" fill="#ffffff" stroke="#2e936f" strokeWidth="1.75" />
                <text x="244" y="145" fill="#006c4d" fontSize="9.5" fontWeight="800" fontFamily="monospace">ART. 32 SECURITY</text>
                <text x="244" y="161" fill="#1c1917" fontSize="11" fontWeight="700">Technical Safeguards</text>

                <circle cx="430" cy="114" r="10" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="2.5" />
                <rect x="362" y="22" width="110" height="52" rx="8" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.5" />
                <text x="372" y="41" fill="#1c1917" fontSize="9.5" fontWeight="800" fontFamily="monospace">ART. 33 &amp; 35</text>
                <text x="372" y="57" fill="#1c1917" fontSize="11" fontWeight="700">DPIA &amp; 72h Gate</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTROLLER VS PROCESSOR DUTY MATRIX & DPIA ESCALATION TRIGGER */}
      <section
        aria-labelledby="gdpr-matrix-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-[#f7d7b0] dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-900/40"
      >
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                Interactive Statutory Role &amp; DPIA Simulation (Illustrative Scenarios)
              </span>
              <h2
                id="gdpr-matrix-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Align Processing Registers by Role &amp; Risk Trigger
              </h2>
            </div>

            <div role="group" aria-label="GDPR organizational role toggle" className="inline-flex rounded-xl bg-white dark:bg-stone-900 border border-[#f7d7b0] p-1">
              {(["Data Controller", "Data Processor"] as GdprRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  aria-pressed={role === r}
                  className={`px-4 py-2 rounded-lg font-mono text-xs font-bold transition-colors cursor-pointer ${
                    role === r
                      ? "bg-[#006c4d] text-white"
                      : "text-stone-700 dark:text-stone-300 hover:text-[#006c4d]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white dark:bg-stone-950 border border-[#f7d7b0] dark:border-stone-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-extrabold uppercase text-[#006c4d]">
                  Active Lens: {role}
                </span>
                <span className="font-mono text-[11px] text-stone-600">
                  {role === "Data Controller" ? "Art. 30(1) Obligations" : "Art. 30(2) Obligations"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {role === "Data Controller"
                  ? "Determines lawful basis (Art. 6), maintains processing purposes, handles Data Subject Rights workflows, and notifies supervisory authorities within 72 hours under Art. 33 where counsel determines notification is required."
                  : "Processes personal data under documented controller instructions, maintains processor-side Art. 30(2) logs, enforces Art. 28 sub-processor flowdowns, and notifies the Controller without undue delay upon a security incident."}
              </p>
              <div className="pt-3 border-t border-stone-200 dark:border-stone-800 space-y-2 text-xs text-stone-700 dark:text-stone-300">
                <div className="font-mono font-bold text-[#b8451a]">OMNiGRC Evidence Track:</div>
                <p>{fw.omniWorkflow}</p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                {(Object.keys(DPIA_TRIGGERS) as DpiaTriggerKey[]).map((key) => {
                  const active = key === triggerKey;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTriggerKey(key)}
                      aria-pressed={active}
                      className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                        active
                          ? "bg-[#f7d7b0] text-stone-900 border-2 border-[#2e936f]"
                          : "bg-white dark:bg-stone-950 text-stone-700 dark:text-stone-300 border border-[#f7d7b0] hover:border-[#2e936f]"
                      }`}
                    >
                      {DPIA_TRIGGERS[key].label}
                    </button>
                  );
                })}
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-stone-950 border border-[#2e936f]/45 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-stone-900 dark:text-white">
                    {trigger.label}
                  </h3>
                  <span className="px-2.5 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#f7d7b0] font-mono text-[11px] font-bold text-stone-900">
                    {trigger.article}
                  </span>
                </div>
                <div className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                  <p>
                    <strong className="text-stone-900 dark:text-white">Technical &amp; Organizational Measure: </strong>
                    {trigger.safeguard}
                  </p>
                  <p className="p-3 rounded-xl bg-[#f7d7b0]/25 dark:bg-stone-900 border border-[#f7d7b0] text-stone-900 dark:text-stone-200">
                    <strong className="text-[#b8451a] font-mono text-[11px] uppercase mr-1.5">Human Escalation:</strong>
                    {trigger.escalateNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISTINCT MAGAZINE-STYLE EDITORIAL TABLE & LEGAL COUNSEL SPLIT (Unique to GDPR) */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              Territorial Scope &amp; Applicability
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              What is {fw.name}?
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {fw.whatItIs}
            </p>
          </div>

          <div className="lg:col-span-8 lg:pl-8 lg:border-l border-[#f7d7b0]">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block mb-4">
              Core Regulatory Applicability Signals
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fw.applicability.map((a) => (
                <div key={a} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
                  <FileText className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Schedule of Implementation Phases */}
        <div className="overflow-x-auto border-y border-stone-200 dark:border-stone-800">
          <table className="w-full min-w-[680px] text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-[#f7d7b0] font-mono text-[11px] uppercase tracking-wider text-stone-700 dark:text-stone-300 bg-[#f7d7b0]/20 dark:bg-stone-900">
                <th className="py-3 px-4">Phase</th>
                <th className="py-3 px-4">Privacy Governance Milestone</th>
                <th className="py-3 px-4">Operational Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
              {fw.implementationPath.map((step) => (
                <tr key={step.step} className="align-top">
                  <td className="py-4 px-4 font-mono font-extrabold text-[#006c4d]">
                    {step.step}
                  </td>
                  <td className="py-4 px-4 font-bold text-stone-900 dark:text-white">
                    {step.title}
                  </td>
                  <td className="py-4 px-4 text-stone-700 dark:text-stone-300 leading-relaxed">
                    {step.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Software Readiness vs Legal Counsel Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase text-[#b8451a] block">
              Common Implementation Mistakes
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {fw.commonMistakes.map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase text-[#006c4d] block">
              How OMNiGRC Operationalizes Privacy Workflows
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
              {fw.omniSupportPoints.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FrameworkFaqAccordion frameworkName={fw.name} faqs={fw.faqs} tone="gdpr" />

      <FrameworkSharedFooter
        fw={fw}
        ctaAccentBg="bg-[#006c4d] hover:opacity-90"
        eyebrowColor="text-[#006c4d] dark:text-[#f7d7b0]"
        extraTruthNote="Legal basis determinations, cross-border SCC adequacy reviews, and Art. 33 authority breach notifications must be approved by qualified DPO or legal counsel."
        lpHref="/lp/gdpr"
        lpLabel="Interactive GDPR LP"
      />
    </div>
  );
};
