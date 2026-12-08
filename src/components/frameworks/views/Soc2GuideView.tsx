"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import type { Framework } from "@/lib/frameworks";
import { FrameworkFaqAccordion } from "@/components/frameworks/FrameworkFaqAccordion";
import { FrameworkSharedFooter } from "@/components/frameworks/views/FrameworkSharedFooter";

type AuditTypeMode = "Type II" | "Type I";
type OptionalWing = "Availability" | "Processing Integrity" | "Confidentiality" | "Privacy";

const WING_DATA: Record<
  OptionalWing,
  { code: string; focus: string; sampleEvidence: string }
> = {
  Availability: {
    code: "A1.1–A1.3",
    focus: "Uptime monitoring thresholds, automated backups, and annual disaster recovery table-top tests.",
    sampleEvidence: "Sample: dr-tests/annual-failover-summary",
  },
  "Processing Integrity": {
    code: "PI1.1–PI1.5",
    focus: "Pipeline reconciliation logs, schema validation checks, and deterministic error escalation alerts.",
    sampleEvidence: "Sample: etl-ops/nightly-reconciliation-report",
  },
  Confidentiality: {
    code: "C1.1–C1.2",
    focus: "Classification tagging, encryption key rotation telemetry, and sanitized disposal attestations.",
    sampleEvidence: "Sample: kms-audit/annual-key-rotation-log",
  },
  Privacy: {
    code: "P1.0–P8.0",
    focus: "Consent collection records, data subject export logs, and third-party disclosure approvals.",
    sampleEvidence: "Sample: privacy-desk/dsar-sla-ledger",
  },
};

export const Soc2GuideView: React.FC<{ fw: Framework }> = ({ fw }) => {
  const [auditType, setAuditType] = useState<AuditTypeMode>("Type II");
  const [selectedWing, setSelectedWing] = useState<OptionalWing>("Availability");

  const wingInfo = WING_DATA[selectedWing];

  return (
    <div className="bg-white dark:bg-stone-950">
      {/* 1. AUTHORITATIVE SPLIT HERO — White + Green #2e936f + Orange #f15e1c */}
      <section
        aria-labelledby="fw-hero-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-10 lg:py-12 border-b border-[#2e936f]/35 dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#ffec69]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2e936f]" aria-hidden="true" />
              <span>{fw.region} • AICPA Trust Services Criteria</span>
            </div>

            <h1
              id="fw-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[2.45rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.12]"
            >
              SOC 2 Type I &amp; II{" "}
              <span className="text-[#2e936f]">Continuous Assurance</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed">
              {fw.desc}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {fw.citations.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-0.5 rounded-full bg-[#2e936f]/12 border border-[#2e936f]/45 text-[#006c4d] dark:text-[#ffec69] font-mono text-xs font-bold"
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
                <span>Walk Through SOC 2 Readiness</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lp/soc-2"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-[#b8451a] bg-[#f7d7b0]/30 border border-[#f15e1c]/45 hover:border-[#f15e1c] transition-colors text-xs sm:text-sm"
              >
                <span>SOC 2 Walkthrough LP</span>
              </Link>
            </div>
          </div>

          {/* Right: Interactive Trust Services Criteria Radar */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#2e936f]/40 dark:border-stone-800 bg-[#2e936f]/8 dark:bg-stone-900 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-lg bg-white dark:bg-stone-950 border border-[#2e936f]/35 p-0.5">
                  {(["Type II", "Type I"] as AuditTypeMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setAuditType(mode)}
                      aria-pressed={auditType === mode}
                      className={`px-3 py-1 rounded-md font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                        auditType === mode
                          ? "bg-[#006c4d] text-white"
                          : "text-stone-700 dark:text-stone-300 hover:text-[#006c4d]"
                      }`}
                    >
                      {mode} Scope
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] font-bold text-[#b8451a] dark:text-[#f7d7b0]">
                  {auditType === "Type II"
                    ? "Operating Effectiveness (3–12 Mo Window)"
                    : "Point-in-Time Design Assessment"}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 flex justify-center">
                  <svg
                    viewBox="0 0 280 230"
                    role="img"
                    aria-label="Concentric SOC 2 Trust Services Criteria radar showing mandatory Security CC1-CC9 core surrounded by optional Availability, Processing Integrity, Confidentiality, and Privacy wings"
                    className="w-full max-w-[270px] h-auto"
                  >
                    <circle
                      cx="140"
                      cy="115"
                      r="94"
                      fill="#ffffff"
                      stroke={auditType === "Type II" ? "#2e936f" : "#f15e1c"}
                      strokeWidth={auditType === "Type II" ? "3.5" : "2"}
                      strokeDasharray={auditType === "Type II" ? "none" : "6 4"}
                    />
                    <circle cx="140" cy="115" r="66" fill="#2e936f" fillOpacity="0.1" stroke="#2e936f" strokeWidth="1.5" />
                    <circle cx="140" cy="115" r="41" fill="#006c4d" />
                    <text x="140" y="111" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
                      SECURITY
                    </text>
                    <text x="140" y="126" textAnchor="middle" fill="#ffec69" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                      CC1 – CC9
                    </text>

                    <text x="140" y="38" textAnchor="middle" fill={selectedWing === "Availability" ? "#b8451a" : "#44403c"} fontSize="9" fontWeight="800" fontFamily="monospace">
                      AVAILABILITY
                    </text>
                    <text x="242" y="118" textAnchor="middle" fill={selectedWing === "Confidentiality" ? "#b8451a" : "#44403c"} fontSize="8.5" fontWeight="800" fontFamily="monospace">
                      CONFID.
                    </text>
                    <text x="140" y="198" textAnchor="middle" fill={selectedWing === "Privacy" ? "#b8451a" : "#44403c"} fontSize="9" fontWeight="800" fontFamily="monospace">
                      PRIVACY
                    </text>
                    <text x="38" y="118" textAnchor="middle" fill={selectedWing === "Processing Integrity" ? "#b8451a" : "#44403c"} fontSize="8.5" fontWeight="800" fontFamily="monospace">
                      INTEGRITY
                    </text>
                  </svg>
                </div>

                <div className="sm:col-span-6 space-y-3">
                  <div className="grid grid-cols-2 gap-1.5">
                    {(Object.keys(WING_DATA) as OptionalWing[]).map((wing) => {
                      const active = wing === selectedWing;
                      return (
                        <button
                          key={wing}
                          type="button"
                          onClick={() => setSelectedWing(wing)}
                          aria-pressed={active}
                          className={`px-2.5 py-2 rounded-lg text-left font-mono text-[10px] font-bold transition-colors cursor-pointer ${
                            active
                              ? "bg-[#b8451a] text-white"
                              : "bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 border border-stone-200 dark:border-stone-700 hover:border-[#2e936f]"
                          }`}
                        >
                          {wing}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-3.5 rounded-xl bg-white dark:bg-stone-950 border border-[#2e936f]/35 space-y-1.5">
                    <div className="font-mono text-[10px] font-extrabold text-[#006c4d] dark:text-[#ffec69]">
                      ILLUSTRATIVE SCOPE • {wingInfo.code}
                    </div>
                    <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                      {wingInfo.focus}
                    </p>
                    <p className="font-mono text-[10px] text-stone-600 pt-1">
                      {wingInfo.sampleEvidence}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ROLLING EVIDENCE SPINE + INTERNAL VS CPA ROLE TABLE */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950">
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                Continuous Evidence Cadence
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5">
                Rolling Observation Ledger &amp; CPA Audit Split
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#b8451a]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              Structured Cadence Without Last-Minute Scramble
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 border-y border-[#2e936f]/35 py-6 bg-[#2e936f]/8 dark:bg-stone-900/40 px-4 rounded-xl">
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] font-extrabold uppercase text-[#006c4d]">
                Day 01–30 • Baseline
              </span>
              <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
                System Description &amp; CC1–CC9 Scope
              </h3>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                Lock policies, risk matrix owners, and engineering repository workflows cleanly.
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] font-extrabold uppercase text-[#006c4d]">
                Monthly • Access Reviews
              </span>
              <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
                Privileged Offboarding &amp; IdP Logs
              </h3>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                Verified role-change attestations recorded with immutable human reviewer timestamps.
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] font-extrabold uppercase text-[#b8451a]">
                Bi-Weekly • CC7.1–CC8.1
              </span>
              <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
                Patching SLA &amp; PR Approval References
              </h3>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                Critical CVE remediation pointers &amp; peer approval audit links preserved continuously.
              </p>
            </div>
            <div className="space-y-1.5">
              <span className="font-mono text-[10px] font-extrabold uppercase text-[#b8451a]">
                Auditor Handover • Read-Only
              </span>
              <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
                Independent CPA Sample Testing
              </h3>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                External AICPA-licensed CPA firm samples population evidence directly across the observation period.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            <div className="lg:col-span-6 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase text-[#006c4d] block">
                Framework Scope &amp; Fit
              </span>
              <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
                Why SaaS &amp; Cloud Teams Operationalize SOC 2 Early
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {fw.whatItIs}
              </p>
              <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300 pt-1">
                {fw.applicability.map((a) => (
                  <li key={a} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] block">
                Audit Role Distinction
              </span>
              <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
                Internal Ownership vs. Independent CPA Attestation
              </h3>
              <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 text-xs">
                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-4 font-bold text-[#006c4d]">OMNiGRC Workspace</span>
                  <span className="col-span-8 text-stone-700 dark:text-stone-300">
                    Control mapping, exception approvals, periodic evidence tracking, readiness gap visibility.
                  </span>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-4 font-bold text-[#b8451a]">Independent CPA Firm</span>
                  <span className="col-span-8 text-stone-700 dark:text-stone-300">
                    Performs independent testing over observation window &amp; issues the formal SOC 2 report.
                  </span>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <span className="col-span-4 font-bold text-stone-900 dark:text-white">Map-Once Workflow</span>
                  <span className="col-span-8 text-stone-700 dark:text-stone-300">
                    {fw.omniWorkflow}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISTINCT HORIZONTAL CHEVRON PROGRESSION RAIL + DUAL PITFALLS/SAFEGUARDS LEDGER */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-[#2e936f]/8 dark:bg-stone-900/30 space-y-10">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
            Execution Sequence
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5">
            Four-Phase Progression to Independent Attestation
          </h2>
        </div>

        {/* Full-width Horizontal Connected Rail */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#2e936f]/30 border-y border-[#2e936f]/35 bg-white dark:bg-stone-950 rounded-xl overflow-hidden">
          {fw.implementationPath.map((step) => (
            <div key={step.step} className="p-5 space-y-2">
              <div className="inline-flex items-center px-2 py-0.5 rounded bg-[#2e936f] text-stone-900 font-mono text-[10px] font-extrabold">
                STEP {step.step}
              </div>
              <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
                {step.title}
              </h3>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase text-[#b8451a] block">
              Common Audit Delays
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
              How OMNiGRC Supports Readiness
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

      <FrameworkFaqAccordion frameworkName={fw.name} faqs={fw.faqs} tone="soc2" />

      <FrameworkSharedFooter
        fw={fw}
        ctaAccentBg="bg-[#006c4d] hover:opacity-90"
        eyebrowColor="text-[#006c4d] dark:text-[#ffec69]"
        extraTruthNote="Formal SOC 2 Type I or Type II reports must be issued by an independent AICPA-licensed CPA firm."
        lpHref="/lp/soc-2"
        lpLabel="SOC 2 Walkthrough LP"
      />
    </div>
  );
};
