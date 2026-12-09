"use client";

import React, { useState } from "react";
import {
  FileText,
  Globe,
  ShieldAlert,
  UserCheck,
  CheckCircle2,
  Scale,
  ArrowRight,
} from "lucide-react";

type EntityRole = "controller" | "processor";

const ROLE_OBLIGATIONS: Record<
  EntityRole,
  {
    badge: string;
    heading: string;
    summary: string;
    duties: { article: string; title: string; detail: string }[];
  }
> = {
  controller: {
    badge: "Articles 6, 13–22, 30(1), 33, 35",
    heading: "Data Controller Accountability",
    summary:
      "Determines the purposes and means of processing EU/UK personal data—responsible for lawful basis, transparency notices, DSAR fulfillment, DPIAs, and supervisory notifications.",
    duties: [
      {
        article: "Art. 6 & 9",
        title: "Lawful Basis & Special Category Ledger",
        detail: "Document Contract, Consent, or Legitimate Interest Assessment rationale per processing workflow.",
      },
      {
        article: "Art. 30(1)",
        title: "Controller RoPA Inventory",
        detail: "Maintain structured records of data categories, retention periods, recipients, and safeguards.",
      },
      {
        article: "Art. 15–22",
        title: "Data Subject Rights Cadence",
        detail: "Track statutory 1-month Access, Erasure, Rectification, and Portability deadlines with audit logs.",
      },
      {
        article: "Art. 33 & 35",
        title: "DPIA & 72-Hour Counsel Readiness",
        detail: "Escalate high-risk profiling or cross-border transfers and prepare incident records for qualified counsel.",
      },
    ],
  },
  processor: {
    badge: "Articles 28, 30(2), 32, 33(2)",
    heading: "Data Processor & B2B SaaS Obligations",
    summary:
      "Processes personal data solely on documented Controller instructions—must govern sub-processor chains, maintain Art. 32 technical safeguards, and notify Controllers promptly.",
    duties: [
      {
        article: "Art. 28",
        title: "DPA & Sub-Processor Authorization",
        detail: "Track executed customer DPAs, downstream sub-processor notices, and flow-down security clauses.",
      },
      {
        article: "Art. 30(2)",
        title: "Processor Processing Register",
        detail: "Log controller instructions, processing categories, and international transfer mechanisms per tenant.",
      },
      {
        article: "Art. 32",
        title: "Encryption, RBAC & Testing Cadence",
        detail: "Crosswalk technical encryption, pseudonymization, and periodic control evidence directly to ISO 27001.",
      },
      {
        article: "Art. 44–49",
        title: "SCCs & Transfer Impact Assessments",
        detail: "Index executed EU Standard Contractual Clauses alongside supplementary safeguards for cross-border syncs.",
      },
    ],
  },
};

interface DpiaTrigger {
  id: string;
  label: string;
  article: string;
  weight: string;
  safeguard: string;
}

const DPIA_TRIGGERS: DpiaTrigger[] = [
  {
    id: "transfers",
    label: "Cross-Border EEA -> Third-Country Transfers",
    article: "Art. 44–46 SCCs",
    weight: "Transfer Impact Assessment (TIA) Required",
    safeguard: "Executed SCC Addendum + KMS Key Residency & Pseudonymization",
  },
  {
    id: "profiling",
    label: "Systematic Profiling or Automated Scoring",
    article: "Art. 22 & 35(3)(a)",
    weight: "Mandatory Article 35 DPIA Gate",
    safeguard: "Meaningful Logic Disclosure + Human Review Escalation Workflow",
  },
  {
    id: "special",
    label: "Special Category Health / Biometric Data (Large Scale)",
    article: "Art. 9 & 35(3)(b)",
    weight: "High-Risk Escalation · DPO Review Mandatory",
    safeguard: "Explicit Art. 9(2) Condition + Strict Field Minimization & RBAC",
  },
];

/**
 * Editorial Controller vs. Processor interactive switcher & GDPR accountability architecture.
 */
export const GdprRoleSwitcherSection: React.FC = () => {
  const [role, setRole] = useState<EntityRole>("controller");
  const active = ROLE_OBLIGATIONS[role];

  return (
    <section
      aria-labelledby="gdpr-role-heading"
      className="w-full py-12 bg-[#f7d7b0]/18 border-y border-[#f7d7b0]"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              GDPR Accountability Split
            </span>
            <h2
              id="gdpr-role-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Tailored Workflows for Controllers and B2B Processors
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select GDPR entity role"
            className="inline-flex p-1 rounded-xl bg-white border border-[#f7d7b0] shadow-xs self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={role === "controller"}
              onClick={() => setRole("controller")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                role === "controller"
                  ? "bg-[#b8451a] text-white"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              Data Controller (Art. 30(1))
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={role === "processor"}
              onClick={() => setRole("processor")}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                role === "processor"
                  ? "bg-[#006c4d] text-white"
                  : "text-stone-700 hover:text-stone-900"
              }`}
            >
              Data Processor (Art. 28 / 30(2))
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#f7d7b0] p-6 sm:p-7 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-stone-200">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                {active.badge}
              </span>
              <h3 className="text-xl font-extrabold text-stone-900">{active.heading}</h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl leading-relaxed">
              {active.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {active.duties.map((duty) => (
              <div
                key={duty.article}
                className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-2"
              >
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006c4d] block">
                  {duty.article}
                </span>
                <h4 className="text-sm font-extrabold text-stone-900">{duty.title}</h4>
                <p className="text-xs text-stone-600 leading-relaxed">{duty.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Interactive Article 35 High-Risk DPIA Trigger Selector + Art. 33 Breach Counsel Gate.
 */
export const GdprDpiaAndBreachSection: React.FC = () => {
  const [selectedTriggerIds, setSelectedTriggerIds] = useState<string[]>(["transfers"]);

  const toggleTrigger = (id: string) => {
    setSelectedTriggerIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeTriggers = DPIA_TRIGGERS.filter((t) => selectedTriggerIds.includes(t.id));

  return (
    <section
      aria-labelledby="gdpr-dpia-heading"
      className="w-full py-12 bg-white"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Art. 35 DPIA Risk Trigger Simulator */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Article 35 &amp; Article 44–49
            </span>
            <h2
              id="gdpr-dpia-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Evaluate DPIA Triggers Before Processing Ships
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
              Select active processing conditions below to inspect required GDPR safeguard linkages and DPO escalation gates.
            </p>
          </div>

          <div className="space-y-2.5">
            {DPIA_TRIGGERS.map((trigger) => {
              const checked = selectedTriggerIds.includes(trigger.id);
              return (
                <button
                  key={trigger.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleTrigger(trigger.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    checked
                      ? "bg-[#f7d7b0]/28 border-[#f15e1c]/65"
                      : "bg-stone-50/70 border-stone-200 hover:border-[#f7d7b0]"
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#006c4d] block">
                      {trigger.article}
                    </span>
                    <span className="text-sm font-bold text-stone-900 block">
                      {trigger.label}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold border shrink-0 ${
                      checked
                        ? "bg-[#b8451a] text-white border-[#b8451a]"
                        : "bg-white text-stone-600 border-stone-300"
                    }`}
                  >
                    {checked ? "Active in Scope" : "Include"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#2e936f]/35 bg-[#2e936f]/6 p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d]">
                Resulting Governance Output ({activeTriggers.length} Condition{activeTriggers.length === 1 ? "" : "s"} Selected)
              </span>
              <Globe className="w-4 h-4 text-[#006c4d]" aria-hidden="true" />
            </div>
            {activeTriggers.length === 0 ? (
              <p className="text-xs text-stone-700">
                Standard Article 30 RoPA documentation and Article 32 security safeguards remain tracked; toggle any high-risk trigger above to inspect escalation gates.
              </p>
            ) : (
              <div className="space-y-2.5">
                {activeTriggers.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl bg-white border border-[#2e936f]/25 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs font-extrabold text-stone-900 block">
                        {t.weight}
                      </span>
                      <span className="text-xs text-stone-600 block">{t.safeguard}</span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0" aria-hidden="true" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Art. 33 Breach Counsel Gate + Global Crosswalk */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#f7d7b0] bg-[#f7d7b0]/18 p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#b8451a]">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                Article 33 Breach Workflow
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-stone-900">
              72-Hour Supervisory Readiness with Qualified Counsel Gating
            </h3>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              OMNiGRC logs incident discovery timestamps, affected EU/UK data categories, and sub-processor containment evidence into a structured timeline—keeping final statutory filing decisions gated by your DPO and legal counsel.
            </p>
            <div className="space-y-2 pt-2 border-t border-[#f7d7b0]">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-800">
                <span>01 · Processor Notice &amp; Triage</span>
                <span className="font-mono text-[11px] text-[#006c4d]">Time-Stamped</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-stone-800">
                <span>02 · Risk to Rights &amp; Freedoms</span>
                <span className="font-mono text-[11px] text-[#b8451a]">DPO Reviewed</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-stone-800">
                <span>03 · Supervisory / Principal Filing</span>
                <span className="font-mono text-[11px] text-stone-700">Legal Sign-Off</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#006c4d]">
              <Scale className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                Unified Privacy &amp; Security Crosswalk
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              Article 32 technical security safeguards, India DPDP Act 2023 Section 8(5) controls, and ISO/IEC 27001 Annex A objectives stay linked to a single internal control catalog.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded-full bg-stone-100 font-mono text-[11px] font-bold text-stone-700">
                Art. 32 &lt;-&gt; ISO 27001
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#f7d7b0]/40 font-mono text-[11px] font-bold text-stone-800">
                Art. 30 &lt;-&gt; DPDP Inventory
              </span>
            </div>
            <div className="pt-2">
              <a
                href="#lead-form"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b8451a] hover:underline"
              >
                Inspect GDPR-to-ISO Crosswalk in Demo
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-stone-600 px-1">
            <UserCheck className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <FileText className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-stone-500" aria-hidden="true" />
              <strong>Regulatory Boundary:</strong> OMNiGRC is privacy governance software and does not constitute legal representation or replace statutory DPO judgment.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
