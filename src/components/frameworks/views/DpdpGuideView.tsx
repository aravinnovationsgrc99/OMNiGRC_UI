"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, Globe2, UserCheck } from "lucide-react";
import type { Framework } from "@/lib/frameworks";
import { FrameworkFaqAccordion } from "@/components/frameworks/FrameworkFaqAccordion";
import { FrameworkSharedFooter } from "@/components/frameworks/views/FrameworkSharedFooter";

interface DpdpRightWorkflow {
  id: string;
  section: string;
  title: string;
  intakeStep: string;
  processorCascade: string;
  humanApproval: string;
  slaGoal: string;
}

const DPDP_WORKFLOWS: DpdpRightWorkflow[] = [
  {
    id: "sec11",
    section: "Section 11",
    title: "Right to Access Information",
    intakeStep: "Data Principal submits verified summary request citing purpose & processor categories.",
    processorCascade: "OMNiGRC identifies linked processing systems & active third-party Data Processors.",
    humanApproval: "Privacy Owner reviews compiled processing summary before dispatch.",
    slaGoal: "Auditable SLA tracker & confirmation log (Illustrative)",
  },
  {
    id: "sec12",
    section: "Section 12",
    title: "Correction, Completion & Erasure",
    intakeStep: "Principal requests factual correction or withdrawal erasure where purpose is no longer served.",
    processorCascade: "Propagation checklist dispatches deletion/correction tasks across linked processor register.",
    humanApproval: "Designated Owner verifies legal retention exceptions before marking ticket closed.",
    slaGoal: "Downstream processor sign-off & audit trail (Illustrative)",
  },
  {
    id: "sec13",
    section: "Section 13",
    title: "Grievance Redressal Mechanism",
    intakeStep: "Principal logs grievance before escalating any complaint to the Data Protection Board of India.",
    processorCascade: "Escalation route notifies Grievance Officer / DPO queue (including SDF obligations where notified).",
    humanApproval: "Grievance Officer logs investigation summary & written response determination.",
    slaGoal: "Timeline readiness tracking prior to DPB gate (Illustrative)",
  },
  {
    id: "sec8_6",
    section: "Section 8(6)",
    title: "Personal Data Breach Intimation",
    intakeStep: "Operational incident ticket triaged with affected system inventory & principal impact estimate.",
    processorCascade: "Links affected processor agreements & Section 8(5) technical safeguard remediation.",
    humanApproval: "Counsel / Grievance Officer authorizes Data Protection Board & Principal intimation drafts.",
    slaGoal: "Dual-track log for DPB & Principals (Illustrative)",
  },
];

export const DpdpGuideView: React.FC<{ fw: Framework }> = ({ fw }) => {
  const [selectedId, setSelectedId] = useState<string>("sec11");
  const workflow = DPDP_WORKFLOWS.find((w) => w.id === selectedId) ?? DPDP_WORKFLOWS[0];

  return (
    <div className="bg-white dark:bg-stone-950">
      {/* 1. PEACH-WASHED STATUTORY HERO — White + Peach #f7d7b0 + Orange #f15e1c */}
      <section
        aria-labelledby="fw-hero-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 border-b border-[#f7d7b0] dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-950"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0]">
              <Globe2 className="w-3.5 h-3.5 text-[#f15e1c]" aria-hidden="true" />
              <span>{fw.region} • Statutory Privacy Operations</span>
            </div>

            <h1
              id="fw-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.11]"
            >
              {fw.name}:{" "}
              <span className="text-[#f15e1c]">Data Fiduciary &amp; Principal Accountability</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-xl">
              {fw.desc}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {fw.citations.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-0.5 rounded-full bg-[#f7d7b0] border border-[#f15e1c]/45 text-stone-900 font-mono text-xs font-bold"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#b8451a] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm"
              >
                <span>Walk Through DPDP Register</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/lp/dpdp-compliance"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-stone-900 bg-white border border-[#f15e1c]/45 hover:border-[#f15e1c] transition-colors text-xs sm:text-sm"
              >
                <span>Interactive DPDP Overview LP</span>
              </Link>
            </div>
          </div>

          {/* Right: Relational Fiduciary-to-Principal Arc SVG */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-800 p-4 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-400 pb-3">
                <span>DPDP Statutory Relationship Model</span>
                <span className="text-[#b8451a]">Sec 5 • 8 • 11–13</span>
              </div>
              <svg
                viewBox="0 0 480 235"
                role="img"
                aria-label="Relational arc showing Data Principal connected via Section 5 Notice and Rights to Data Fiduciary and Section 8(2) Processors, with Grievance Officer and DPB escalation boundary"
                className="w-full h-auto"
              >
                <path
                  d="M78 130 A162 96 0 0 1 402 130"
                  fill="none"
                  stroke="#f15e1c"
                  strokeWidth="3"
                />
                <path
                  d="M402 146 A162 72 0 0 1 78 146"
                  fill="none"
                  stroke="#fab60a"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />

                <rect x="155" y="14" width="170" height="44" rx="22" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.75" />
                <text x="240" y="34" textAnchor="middle" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">
                  SEC 5–6 • CONSENT
                </text>
                <text x="240" y="48" textAnchor="middle" fill="#1c1917" fontSize="10.5" fontWeight="700">
                  Itemized Notice &amp; Withdrawal
                </text>

                <rect x="12" y="112" width="136" height="58" rx="12" fill="#f7d7b0" fillOpacity="0.25" stroke="#f15e1c" strokeWidth="2" />
                <text x="80" y="135" textAnchor="middle" fill="#b8451a" fontSize="10" fontWeight="800" fontFamily="monospace">
                  DATA PRINCIPAL
                </text>
                <text x="80" y="152" textAnchor="middle" fill="#1c1917" fontSize="10">
                  Access / Erasure / Sec 13
                </text>

                <rect x="332" y="112" width="136" height="58" rx="12" fill="#ffffff" stroke="#f15e1c" strokeWidth="2" />
                <text x="400" y="135" textAnchor="middle" fill="#b8451a" fontSize="10" fontWeight="800" fontFamily="monospace">
                  DATA FIDUCIARY
                </text>
                <text x="400" y="152" textAnchor="middle" fill="#1c1917" fontSize="10">
                  Sec 8(5) Safeguards &amp; DP
                </text>

                <rect x="148" y="182" width="184" height="42" rx="10" fill="#ffec69" stroke="#fab60a" strokeWidth="1.5" />
                <text x="240" y="200" textAnchor="middle" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">
                  SEC 8(6) &amp; SEC 13 SLA
                </text>
                <text x="240" y="214" textAnchor="middle" fill="#44403c" fontSize="10">
                  Grievance Desk &amp; DPB Intimation
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE DATA PRINCIPAL RIGHTS & FIDUCIARY SLA STEPPER */}
      <section
        aria-labelledby="dpdp-sla-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-[#f7d7b0] dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                Interactive Statutory Workflow Simulation (Illustrative Walkthrough)
              </span>
              <h2
                id="dpdp-sla-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Trace Fiduciary Obligations Across DPDP Sections 8 &amp; 11–13
              </h2>
            </div>

            <div role="tablist" aria-label="DPDP section workflow selector" className="flex flex-wrap gap-2">
              {DPDP_WORKFLOWS.map((w) => {
                const selected = w.id === selectedId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(w.id)}
                    className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#b8451a] text-white"
                        : "bg-[#f7d7b0]/25 dark:bg-stone-900 text-stone-800 dark:text-stone-200 border border-[#f7d7b0] hover:border-[#f15e1c]"
                    }`}
                  >
                    {w.section}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#f7d7b0]/20 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-800 p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#f7d7b0]">
              <div>
                <span className="font-mono text-xs font-extrabold text-[#b8451a] uppercase">
                  {workflow.section}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white">
                  {workflow.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#f7d7b0] font-mono text-[11px] font-bold text-[#b8451a]">
                <UserCheck className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
                {workflow.slaGoal}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2 p-4 rounded-xl bg-white dark:bg-stone-950 border border-[#f7d7b0]">
                <span className="font-mono text-[10px] font-extrabold uppercase text-[#b8451a]">
                  01 • Request / Incident Intake
                </span>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {workflow.intakeStep}
                </p>
              </div>
              <div className="space-y-2 p-4 rounded-xl bg-white dark:bg-stone-950 border border-[#f7d7b0]">
                <span className="font-mono text-[10px] font-extrabold uppercase text-[#b8451a]">
                  02 • Sec 8(2) Processor Cascade
                </span>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {workflow.processorCascade}
                </p>
              </div>
              <div className="space-y-2 p-4 rounded-xl bg-[#f7d7b0]/55 dark:bg-stone-950 border border-[#f15e1c]">
                <span className="font-mono text-[10px] font-extrabold uppercase text-stone-900">
                  03 • Human Officer Sign-Off
                </span>
                <p className="text-xs sm:text-sm text-stone-900 dark:text-stone-100 font-medium leading-relaxed">
                  {workflow.humanApproval}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISTINCT SEQUENTIAL STATUTORY ROADMAP LEDGER + APPLICABILITY BRIEF */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-[#f7d7b0] dark:border-stone-800 bg-[#f7d7b0]/15 dark:bg-stone-900/30 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Statutory Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              Scope Under India&apos;s DPDP Act, 2023
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {fw.whatItIs}
            </p>
          </div>

          <div className="lg:col-span-7 bg-white dark:bg-stone-950 border border-[#f7d7b0] rounded-2xl p-5 sm:p-6 space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] block">
              Who Must Operationalize DPDP
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-800 dark:text-stone-200">
              {fw.applicability.map((a) => (
                <div key={a} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Vertical Numbered Statutory Track */}
        <div className="divide-y divide-[#f7d7b0] border-y border-[#f7d7b0] bg-white dark:bg-stone-950 rounded-xl">
          {fw.implementationPath.map((step, i) => (
            <div key={step.step} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-2 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#f7d7b0] text-stone-900 font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                  {step.step}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase text-stone-600">
                  {i < 2 ? "Fiduciary Setup" : "Live Governance"}
                </span>
              </div>
              <h3 className="md:col-span-4 text-sm sm:text-base font-extrabold text-stone-900 dark:text-white">
                {step.title}
              </h3>
              <p className="md:col-span-6 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] block">
              Common Fiduciary Gaps
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {fw.commonMistakes.map((m) => (
                <li key={m} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] block">
              How OMNiGRC Operationalizes DPDP
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
              {fw.omniSupportPoints.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FrameworkFaqAccordion frameworkName={fw.name} faqs={fw.faqs} tone="dpdp" />

      <FrameworkSharedFooter
        fw={fw}
        ctaAccentBg="bg-[#b8451a] hover:opacity-90"
        eyebrowColor="text-[#b8451a] dark:text-[#f7d7b0]"
        surfaceBg="bg-[#f7d7b0]/20 dark:bg-stone-950"
        extraTruthNote="Legal advice on Significant Data Fiduciary classification, Central Government DPDP Rules notifications, and Data Protection Board filings must be reviewed by qualified counsel."
        lpHref="/lp/dpdp-compliance"
        lpLabel="DPDP Walkthrough LP"
      />
    </div>
  );
};
