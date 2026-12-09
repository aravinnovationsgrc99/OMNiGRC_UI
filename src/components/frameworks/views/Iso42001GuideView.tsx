"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, Cpu, UserCheck } from "lucide-react";
import type { Framework } from "@/lib/frameworks";
import { FrameworkFaqAccordion } from "@/components/frameworks/FrameworkFaqAccordion";
import { FrameworkSharedFooter } from "@/components/frameworks/views/FrameworkSharedFooter";

interface AiModelScenario {
  id: string;
  label: string;
  role: string;
  tier: string;
  biasRiskScore: string;
  dataSource: string;
  annexTargets: string[];
  humanGateRule: string;
  postMarketMonitor: string;
}

const AI_SCENARIOS: AiModelScenario[] = [
  {
    id: "mapper",
    label: "Advisory Control Mapper",
    role: "Internal Governance Copilot (Illustrative)",
    tier: "Limited Risk — Decision Support",
    biasRiskScore: "4 / 25 (Low — Sample Score)",
    dataSource: "Customer policy text & clause index (zero cross-tenant training)",
    annexTargets: ["A.5 Impact Assessment", "A.7 Data Provenance", "A.9 Responsible Use"],
    humanGateRule: "Suggestions remain pending until designated Compliance Owner clicks approve.",
    postMarketMonitor: "Monthly review cadence across approved policy-to-control mappings.",
  },
  {
    id: "triage",
    label: "Vendor Questionnaire Triage",
    role: "Third-Party Intake Classifier (Illustrative)",
    tier: "Elevated Risk — Operational Routing",
    biasRiskScore: "10 / 25 (Medium — Sample Score)",
    dataSource: "Uploaded vendor questionnaires + public trust-portal references",
    annexTargets: ["A.4 Resource Inventory", "A.6 Lifecycle Testing", "A.8 Transparency"],
    humanGateRule: "High-tier vendor classifications require explicit Security Owner confirmation.",
    postMarketMonitor: "Quarterly sampling comparing reviewer overrides against initial classification.",
  },
  {
    id: "clinical",
    label: "Restricted Document Assistant",
    role: "Policy Summarizer (Illustrative)",
    tier: "High-Oversight — Strict PII Exclusion",
    biasRiskScore: "15 / 25 (Elevated — Mitigated Sample)",
    dataSource: "Minimized document excerpts with explicit retention bounds",
    annexTargets: ["A.5 Algorithmic Harm Eval", "A.7 Consent & Lineage", "A.9 Human Override"],
    humanGateRule: "No unsupervised external output; human specialist approves every published record.",
    postMarketMonitor: "Continuous issue-flag logging & incident review workflow.",
  },
];

export const Iso42001GuideView: React.FC<{ fw: Framework }> = ({ fw }) => {
  const [selectedId, setSelectedId] = useState<string>("mapper");
  const scenario = AI_SCENARIOS.find((s) => s.id === selectedId) ?? AI_SCENARIOS[0];

  return (
    <div className="bg-white dark:bg-stone-950">
      {/* 1. WIDE EDITORIAL HERO + FULL-WIDTH DYNAMIC AI LIFECYCLE PIPELINE — White + Light Yellow #ffec69 + Golden Yellow #fab60a */}
      <section
        aria-labelledby="fw-hero-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-8 sm:pt-10 pb-10 border-b border-[#fab60a] dark:border-stone-800 bg-gradient-to-b from-[#ffec69]/20 to-white dark:from-stone-900 dark:to-stone-950"
      >
        <div className="max-w-5xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffec69] text-stone-900 font-mono text-[11px] font-extrabold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
            <span>{fw.region} • Artificial Intelligence Management System (AIMS)</span>
          </div>

          <h1
            id="fw-hero-heading"
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.1]"
          >
            {fw.name}: Governing AI Models{" "}
            <span className="text-[#f15e1c]">Without Blind Automation</span>
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-stone-700 dark:text-stone-300 leading-relaxed max-w-3xl">
            {fw.desc}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#b8451a] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm"
            >
              <span>Inspect AIMS Architecture</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/frameworks"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-stone-900 bg-[#ffec69] hover:bg-[#fab60a] border border-[#fab60a] transition-colors text-xs sm:text-sm"
            >
              <span>Compare With ISO 27001</span>
            </Link>
          </div>
        </div>

        {/* Full-Width Horizontal AI Lifecycle SVG Pipeline */}
        <div className="mt-8 rounded-2xl border border-[#fab60a] dark:border-stone-700 bg-white dark:bg-stone-900 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 font-mono text-[11px] font-bold text-stone-700 dark:text-stone-300">
            <span className="uppercase tracking-wider">ISO 42001 End-to-End AI Lifecycle Telemetry</span>
            <span className="px-2.5 py-0.5 rounded bg-[#ffec69] text-stone-900">
              Human-in-the-Loop Enforced
            </span>
          </div>
          <svg
            viewBox="0 0 880 120"
            role="img"
            aria-label="Four-stage AI lifecycle flow from Data Provenance to Model Registry, Algorithmic Impact Assessment, and Human Ratification Gate"
            className="w-full h-auto"
          >
            <line x1="90" y1="54" x2="790" y2="54" stroke="#fab60a" strokeWidth="3" strokeDasharray="6 4" />

            <rect x="12" y="16" width="180" height="78" rx="10" fill="#ffec69" fillOpacity="0.2" stroke="#fab60a" strokeWidth="2" />
            <text x="26" y="39" fill="#b8451a" fontSize="10" fontWeight="800" fontFamily="monospace">01 • A.7 DATA LINEAGE</text>
            <text x="26" y="59" fill="#1c1917" fontSize="12.5" fontWeight="800">Dataset Provenance</text>
            <text x="26" y="77" fill="#57534e" fontSize="10.5">Consent &amp; quality baseline</text>

            <rect x="234" y="16" width="180" height="78" rx="10" fill="#ffec69" fillOpacity="0.55" stroke="#fab60a" strokeWidth="2" />
            <text x="248" y="39" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">02 • A.4 AI INVENTORY</text>
            <text x="248" y="59" fill="#1c1917" fontSize="12.5" fontWeight="800">Model Asset Registry</text>
            <text x="248" y="77" fill="#44403c" fontSize="10.5">Vendors, scope &amp; owners</text>

            <rect x="456" y="16" width="188" height="78" rx="10" fill="#ffffff" stroke="#f15e1c" strokeWidth="2" />
            <text x="470" y="39" fill="#b8451a" fontSize="10" fontWeight="800" fontFamily="monospace">03 • A.5 IMPACT EVAL</text>
            <text x="470" y="59" fill="#1c1917" fontSize="12.5" fontWeight="800">5×5 Algorithmic Risk</text>
            <text x="470" y="77" fill="#57534e" fontSize="10.5">Bias, drift &amp; harm scoring</text>

            <rect x="684" y="16" width="184" height="78" rx="10" fill="#f15e1c" stroke="#f15e1c" strokeWidth="2" />
            <text x="698" y="39" fill="#ffec69" fontSize="10" fontWeight="800" fontFamily="monospace">04 • A.9 OVERSIGHT</text>
            <text x="698" y="59" fill="#1c1917" fontSize="12.5" fontWeight="900">Human Ratification</text>
            <text x="698" y="77" fill="#1c1917" fontSize="10.5" fontWeight="600">Override &amp; sign-off audit</text>
          </svg>
        </div>
      </section>

      {/* 2. INTERACTIVE AI MODEL GOVERNANCE SIMULATOR */}
      <section
        aria-labelledby="iso42001-sim-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                Interactive Workflow Simulation (Illustrative Use Cases)
              </span>
              <h2
                id="iso42001-sim-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight"
              >
                Inspect Oversight Controls Per Deployed AI Use Case
              </h2>
            </div>

            <div role="tablist" aria-label="AI use case selector" className="flex flex-wrap gap-2">
              {AI_SCENARIOS.map((s) => {
                const selected = s.id === selectedId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(s.id)}
                    className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#ffec69] text-stone-900 border-2 border-[#f15e1c]"
                        : "bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:border-[#fab60a]"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#ffec69]/20 dark:bg-stone-900 border border-[#fab60a] flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-[#ffec69] text-stone-900">
                    {scenario.tier}
                  </span>
                  <span className="font-mono text-xs font-extrabold text-[#b8451a]">
                    {scenario.biasRiskScore}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
                  {scenario.label}
                </h3>
                <p className="text-xs font-mono text-stone-700 dark:text-stone-400">
                  {scenario.role}
                </p>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  <strong className="text-stone-900 dark:text-white">Data Provenance: </strong>
                  {scenario.dataSource}
                </p>
              </div>

              <div className="pt-4 border-t border-[#fab60a] space-y-2">
                <span className="font-mono text-[10px] font-bold uppercase text-stone-700 dark:text-stone-400 block">
                  Mapped Annex A Objectives
                </span>
                <div className="flex flex-wrap gap-2">
                  {scenario.annexTargets.map((target) => (
                    <span
                      key={target}
                      className="px-2.5 py-1 rounded-md bg-white dark:bg-stone-950 border border-[#fab60a] text-stone-900 dark:text-stone-100 font-mono text-[11px] font-bold"
                    >
                      {target}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
              <div className="py-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#ffec69] border border-[#fab60a] flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5 text-stone-900" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#b8451a]">
                    Mandatory Human Approval Gate
                  </span>
                  <h4 className="text-base font-extrabold text-stone-900 dark:text-white">
                    Accountable Owner Sign-Off Rule
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {scenario.humanGateRule}
                  </p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#f7d7b0]/40 border border-[#f15e1c]/45 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#b8451a]" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-[10px] font-bold uppercase text-[#b8451a]">
                    Post-Deployment Surveillance (Clause 9)
                  </span>
                  <h4 className="text-base font-extrabold text-stone-900 dark:text-white">
                    Periodic Drift &amp; Exception Monitoring
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                    {scenario.postMarketMonitor}
                  </p>
                </div>
              </div>

              <div className="py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase text-stone-600 block">
                    Control Domains Covered
                  </span>
                  <p className="text-xs text-stone-700 dark:text-stone-300 mt-1">
                    {fw.controlDomains.join(" • ")}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase text-stone-600 block">
                    Selected Citations
                  </span>
                  <p className="font-mono text-xs font-bold text-[#b8451a] mt-1">
                    {fw.citations.join(" • ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STAGGERED VERTICAL STEPPER + SCOPE BRIEF */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-[#ffec69]/15 dark:bg-stone-900/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              ISO 42001 Operational Context
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              Extending ISMS Rigor to AI Systems
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {fw.whatItIs}
            </p>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-[#fab60a] space-y-2.5">
              <span className="font-mono text-[10px] font-bold uppercase text-[#b8451a] block">
                Who Requires ISO 42001 Readiness
              </span>
              <ul className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
                {fw.applicability.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#fab60a] mt-1.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 relative pl-6 border-l-2 border-[#fab60a] space-y-8">
            {fw.implementationPath.map((step) => (
              <div key={step.step} className="relative space-y-1.5">
                <span
                  className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#ffec69] border-2 border-[#f15e1c]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a]">
                  Stage {step.step}
                </span>
                <h3 className="text-lg font-extrabold text-stone-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PITFALLS VS SUPPORT */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase text-[#b8451a] block">
              AI Governance Pitfalls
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
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase text-[#b8451a] block">
              How OMNiGRC Operationalizes AI Governance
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

      <FrameworkFaqAccordion frameworkName={fw.name} faqs={fw.faqs} tone="iso42001" />

      <FrameworkSharedFooter
        fw={fw}
        ctaAccentBg="bg-[#b8451a] hover:opacity-90"
        eyebrowColor="text-[#b8451a] dark:text-[#ffec69]"
        extraTruthNote="Accredited ISO 42001 AIMS certification requires external examination by an accredited registrar."
        lpHref="/lp/iso-42001"
        lpLabel="Interactive ISO 42001 LP"
      />
    </div>
  );
};
