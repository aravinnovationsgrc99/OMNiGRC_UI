"use client";

import React, { useState } from "react";
import {
  Cpu,
  Scale,
  UserCheck,
  Database,
  CheckCircle2,
  AlertTriangle,
  Link2,
} from "lucide-react";

const AIMS_LIFECYCLE_NODES = [
  {
    clause: "Clauses 4–5 + A.4",
    title: "AI Inventory & Context",
    summary: "Catalog models, third-party LLM APIs, and internal automation scope.",
    output: "Verified AI Asset Register",
  },
  {
    clause: "Clause 6 + A.5",
    title: "Impact & Bias Evaluation",
    summary: "Assess fairness, transparency, privacy, and societal harms on a 5×5 scale.",
    output: "Documented A.5 Impact Record",
  },
  {
    clause: "Annex A.6–A.8",
    title: "Safeguards & Data Lineage",
    summary: "Bind training-source rules, system disclosures, and drift monitoring cadence.",
    output: "Controlled Model Release Gate",
  },
  {
    clause: "Clauses 9–10 + A.9",
    title: "Human Ratification & Audit",
    summary: "Capture named owner sign-off, exception history, and management review logs.",
    output: "Accredited AIMS Readiness",
  },
];

interface AiUseCaseSpec {
  id: string;
  label: string;
  clauseTag: string;
  owner: string;
  annexScope: string[];
  impactScore: string;
  humanGate: string;
  detail: string;
}

const AI_USE_CASES: AiUseCaseSpec[] = [
  {
    id: "copilot",
    label: "Advisory Policy Copilot",
    clauseTag: "Annex A.5 + A.8",
    owner: "VP Security Architecture",
    annexScope: ["A.7 Data Provenance", "A.8 Transparency", "A.9 Human Oversight"],
    impactScore: "Moderate (3 × 2) — Mitigated via Zero-Training Isolation",
    humanGate: "Compliance Owner explicitly approves every suggested framework mapping.",
    detail:
      "Internal RAG workflows assisting policy authoring keep tenant boundaries isolated and preserve human approval sign-off before controls publish.",
  },
  {
    id: "vendor",
    label: "Third-Party LLM Intake",
    clauseTag: "Annex A.10 Supplier AI",
    owner: "Third-Party Risk Lead",
    annexScope: ["A.4 AI Resources", "A.10 Supplier Governance", "GDPR Art. 28"],
    impactScore: "Elevated (4 × 3) — Contract & Sub-Processor Attestation Required",
    humanGate: "Procurement & Legal sign off vendor model retention terms before production API keys activate.",
    detail:
      "Evaluates external foundation model vendors alongside supplier agreements, retention SLAs, and cross-mapped ISO 27001 / GDPR obligations.",
  },
  {
    id: "classifier",
    label: "Automated Triage Model",
    clauseTag: "Clause 9 + A.6 Drift",
    owner: "ML Governance Lead",
    annexScope: ["A.6 Lifecycle Controls", "A.9 Human Override", "Clause 9 Audit"],
    impactScore: "High Impact (4 × 4) — Scheduled Monthly Override Review",
    humanGate: "Named operator reviews statistical variance and override exceptions every 30 days.",
    detail:
      "Tracks ongoing accuracy thresholds, human appeal mechanisms, and periodic bias review artifacts within your Continuous Improvement loop.",
  },
];

const ANNEX_A_PILLARS = [
  {
    id: "A.2–A.3",
    title: "Policy & Accountability",
    items: ["Named AI Governance Owner", "Board & Leadership Mandate", "Escalation Authority Matrix"],
    tone: "bg-[#ffec69]/35 border-[#fab60a]",
  },
  {
    id: "A.4–A.5",
    title: "Inventory & Impact Tests",
    items: ["First & Third-Party AI Scope", "5×5 Societal & Bias Impact", "Intended Use Boundaries"],
    tone: "bg-white border-stone-200",
  },
  {
    id: "A.6–A.8",
    title: "Data & Lifecycle Rigor",
    items: ["Training Data Provenance", "Model Card Disclosures", "Post-Deployment Drift Logs"],
    tone: "bg-[#f7d7b0]/25 border-[#f7d7b0]",
  },
  {
    id: "A.9–A.10",
    title: "Oversight & Third Parties",
    items: ["Human Override Verification", "Supplier AI SLA Tracking", "External User Disclosures"],
    tone: "bg-[#2e936f]/8 border-[#2e936f]/35",
  },
];

/**
 * Interactive 4-stage AIMS operating cadence band for ISO/IEC 42001 landing page.
 */
export const Iso42001LifecycleStrip: React.FC = () => {
  return (
    <section
      aria-labelledby="iso42001-lifecycle-heading"
      className="w-full py-12 bg-[#ffec69]/15 border-y border-[#fab60a]/45"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Clauses 4–10 AIMS Architecture
            </span>
            <h2
              id="iso42001-lifecycle-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              From Shadow AI Sprawl to Audited AIMS Governance
            </h2>
          </div>
          <p className="text-sm text-stone-700 max-w-md">
            ISO/IEC 42001 builds an organizational management system around AI—not a one-time engineering checklist.
          </p>
        </div>

        {/* Connected 4-node horizontal rail on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {AIMS_LIFECYCLE_NODES.map((node, index) => (
            <div
              key={node.clause}
              className="relative rounded-2xl bg-white border border-[#fab60a]/55 p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a]">
                  0{index + 1} · {node.clause}
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#fab60a]" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-stone-900">{node.title}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{node.summary}</p>
              </div>
              <div className="pt-2.5 border-t border-stone-100 flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#006c4d]">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{node.output}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Interactive AI Use Case & Human Gate Explorer + Annex A Pillar Architecture.
 */
export const Iso42001GovernanceWorkbench: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(AI_USE_CASES[0].id);
  const activeCase = AI_USE_CASES.find((c) => c.id === selectedId) || AI_USE_CASES[0];

  return (
    <section
      aria-labelledby="iso42001-workbench-heading"
      className="w-full py-12 bg-white"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Asymmetric Interactive AI Use Case Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Interactive AI System Scoping
            </span>
            <h2
              id="iso42001-workbench-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Inspect How Annex A Governs Real AI Workflows
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Select an AI deployment profile to inspect its Annex A impact criteria, data provenance controls, and mandatory human ratification gate inside OMNiGRC.
            </p>

            <div className="space-y-2 pt-1" role="tablist" aria-label="AI deployment profile selector">
              {AI_USE_CASES.map((item) => {
                const selected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      selected
                        ? "bg-[#ffec69]/35 border-[#fab60a] shadow-sm"
                        : "bg-stone-50/70 border-stone-200 hover:border-[#fab60a]/70 hover:bg-white"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a] block">
                        {item.clauseTag}
                      </span>
                      <span className="text-sm font-extrabold text-stone-900 block mt-0.5">
                        {item.label}
                      </span>
                    </div>
                    <Cpu
                      className={`w-4 h-4 shrink-0 ${selected ? "text-[#b8451a]" : "text-stone-400"}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={`${activeCase.label} specification`}
            className="lg:col-span-7 rounded-2xl border border-[#fab60a]/60 bg-white overflow-hidden shadow-sm"
          >
            <div className="px-6 py-4 bg-[#ffec69]/30 border-b border-[#fab60a]/45 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-[#b8451a]" aria-hidden="true" />
                <span className="font-bold text-sm text-stone-900">{activeCase.label}</span>
              </div>
              <span className="font-mono text-[11px] font-bold text-[#006c4d] bg-white px-2.5 py-0.5 rounded-full border border-[#2e936f]/35">
                Owner: {activeCase.owner}
              </span>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-stone-700 leading-relaxed">{activeCase.detail}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                    Required Annex A Controls
                  </span>
                  <ul className="space-y-1.5">
                    {activeCase.annexScope.map((ctrl) => (
                      <li key={ctrl} className="text-xs font-semibold text-stone-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#fab60a]" aria-hidden="true" />
                        {ctrl}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#f7d7b0]/20 border border-[#f7d7b0] space-y-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#b8451a] block">
                    Clause 6 Impact Rating
                  </span>
                  <p className="text-xs font-bold text-stone-900 leading-snug">
                    {activeCase.impactScore}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#2e936f]/8 border border-[#2e936f]/30 flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-0.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006c4d] block">
                    Mandatory Human Oversight Gate (Annex A.9)
                  </span>
                  <p className="text-xs text-stone-800 leading-relaxed">{activeCase.humanGate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Annex A.2–A.10 Four-Pillar Summary & Crosswalk Band */}
        <div className="pt-4 border-t border-stone-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                Annex A Structural Coverage
              </span>
              <h3 className="text-xl font-extrabold text-stone-900">
                38+ AI Objectives Synchronized with ISO 27001 &amp; Privacy Laws
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#b8451a]">
              <Link2 className="w-4 h-4" aria-hidden="true" />
              Shared Controls Crosswalked Once
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ANNEX_A_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className={`rounded-2xl border p-4 space-y-2.5 ${pillar.tone}`}
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-700 block">
                  {pillar.id}
                </span>
                <h4 className="text-sm font-extrabold text-stone-900">{pillar.title}</h4>
                <ul className="space-y-1 text-xs text-stone-700">
                  {pillar.items.map((pt) => (
                    <li key={pt} className="flex items-start gap-1.5">
                      <span className="text-[#b8451a] font-bold">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Transparent Scope Boundary Banner */}
          <div className="rounded-xl border border-[#f7d7b0] bg-[#f7d7b0]/20 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-stone-800">
              <AlertTriangle className="w-4 h-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Scope Clarity:</strong> OMNiGRC organizes AIMS impact records, lineage pointers, and internal sign-offs—without scanning model binaries or replacing external accredited body certification.
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#006c4d] shrink-0">
              <Database className="w-3.5 h-3.5" aria-hidden="true" />
              ISO 27001 Crosswalk Included
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
