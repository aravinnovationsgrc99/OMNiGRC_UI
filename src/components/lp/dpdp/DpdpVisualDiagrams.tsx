"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  UserCheck,
  Database,
  Scale,
  AlertTriangle,
  ShieldCheck,
  Building2,
  FileText,
  RefreshCw,
} from "lucide-react";

const DPDP_CHALLENGES = [
  {
    code: "01 FRAGMENTED NOTICES",
    title: "Notice Versions Buried in Code & Docs",
    problem: "Privacy notices lack purpose-by-purpose version tracking.",
    fix: "Versioned notice hub binds each purpose tag to consent receipts.",
  },
  {
    code: "02 PROCESSOR BLIND SPOTS",
    title: "Unmapped Vendors Handling PII",
    problem: "Sub-processors hold personal data without verified DPA schedules.",
    fix: "Central processor register tracks DPAs and Section 8(5) checks.",
  },
  {
    code: "03 SAFEGUARD & ESCALATION DRIFT",
    title: "Ad-Hoc Breach & Erasure Tracking",
    problem: "Principal deletion requests and incident tasks slip across spreadsheets.",
    fix: "Tracked Section 11–13 SLAs and Section 8(6) counsel handoffs.",
  },
];

const LIFECYCLE_STAGES = [
  {
    step: "01",
    phase: "Collect & Itemize",
    clause: "Section 5",
    summary: "Present itemized English & Schedule VIII notice before data intake.",
    dot: "bg-[#f15e1c]",
    text: "text-[#b8451a] dark:text-[#f7d7b0]",
  },
  {
    step: "02",
    phase: "Process Specified Purpose",
    clause: "Sections 4 & 6",
    summary: "Bind explicit affirmative opt-ins to KYC, billing, or telemetry workflows.",
    dot: "bg-[#2e936f]",
    text: "text-[#006c4d] dark:text-[#ffec69]",
  },
  {
    step: "03",
    phase: "Safeguard & Govern",
    clause: "Section 8(1)–8(5)",
    summary: "Enforce encryption, RBAC, and valid third-party Data Processor contracts.",
    dot: "bg-[#fab60a]",
    text: "text-[#b8451a] dark:text-[#fab60a]",
  },
  {
    step: "04",
    phase: "Withdraw & Erase",
    clause: "Sec 6(4) & 8(7)",
    summary: "Propagate consent revocation or erasure across stores and sub-processors.",
    dot: "bg-stone-800 dark:bg-stone-200",
    text: "text-stone-900 dark:text-white",
  },
];

interface NoticeScenario {
  id: "kyc" | "billing" | "analytics";
  label: string;
  sectionRef: string;
  basis: string;
  noticeVersion: string;
  retentionRule: string;
  withdrawalBehavior: string;
  artifacts: string[];
}

const NOTICE_SCENARIOS: NoticeScenario[] = [
  {
    id: "kyc",
    label: "Customer Onboarding & KYC",
    sectionRef: "Section 5(1) + 6(1)",
    basis: "Explicit Consent • Itemized Purpose Notice",
    noticeVersion: "notice-onboarding-v2.4",
    retentionRule: "Purge post-account closure unless statutory law applies",
    withdrawalBehavior: "Revokes non-mandatory enrichment; alerts Privacy Owner",
    artifacts: [
      "notice-v2.4-en-hi",
      "consent-receipt-904",
      "dpo-contact-ref",
    ],
  },
  {
    id: "billing",
    label: "Payment & Tax Statutory Records",
    sectionRef: "Section 7 + 8(7)",
    basis: "Specified Statutory Purpose Boundary",
    noticeVersion: "notice-billing-v1.8",
    retentionRule: "Restricted archival store with scoped RBAC controls",
    withdrawalBehavior: "Halts promotional processing; retains tax invoice log",
    artifacts: [
      "billing-purpose-scope",
      "tax-retention-tag",
      "gateway-processor-dpa",
    ],
  },
  {
    id: "analytics",
    label: "Optional Product Telemetry",
    sectionRef: "Section 6(4) Equal-Ease",
    basis: "Unbundled Affirmative Opt-In",
    noticeVersion: "notice-analytics-v3.1",
    retentionRule: "90-day sliding purge with automated anonymization",
    withdrawalBehavior: "Instant opt-out syncs collector & processor webhook",
    artifacts: [
      "unbundled-optin-proof",
      "equal-ease-revoke-log",
      "subprocessor-sync-ref",
    ],
  },
];

const INVENTORY_ENTRIES = [
  {
    store: "Primary Identity & KYC Store",
    category: "Identity",
    fields: "Full name, phone, work email, verified ID token",
    safeguard: "AES-256 + TLS 1.3 + Scoped RBAC",
    transferFlag: "India Region • Sec 16 Checked",
    retention: "Account Life + Sec 8(7)",
  },
  {
    store: "Billing & Settlement Ledger",
    category: "Financial",
    fields: "Tax ID, invoice contact, masked payment reference",
    safeguard: "Tokenized Vault + KMS Key Rotation",
    transferFlag: "Approved Processor Gateway",
    retention: "Statutory Tax Schedule",
  },
  {
    store: "Support & Telemetry Logs",
    category: "Telemetry",
    fields: "Masked IP, support ticket payloads, audit trail",
    safeguard: "PII Redaction Gate + Access Logs",
    transferFlag: "Listed in DPA Register",
    retention: "90-Day Rolling Purge",
  },
];

type RightMode = "access" | "erasure" | "grievance";

const RIGHTS_WORKFLOWS: Record<
  RightMode,
  {
    description: string;
    steps: { label: string; owner: string; detail: string }[];
  }
> = {
  access: {
    description:
      "Compile a verified summary of personal data processed, active purposes, and processors with whom data was shared (Section 11).",
    steps: [
      { label: "01 Identity Check", owner: "Intake Desk", detail: "Authenticate Data Principal" },
      { label: "02 Inventory Query", owner: "Data Owner", detail: "Fetch active stores & purposes" },
      { label: "03 Processor List", owner: "Vendor Desk", detail: "Attach Sec 8(2) processor list" },
      { label: "04 Issue Summary", owner: "DPO Review", detail: "Archive disclosure confirmation" },
    ],
  },
  erasure: {
    description:
      "Correct inaccurate personal data or complete verified erasure once purpose ends and legal locks allow (Section 12).",
    steps: [
      { label: "01 Scope Check", owner: "Privacy Desk", detail: "Verify legal retention bounds" },
      { label: "02 Store Update", owner: "Engineering", detail: "Mutate or purge primary records" },
      { label: "03 Vendor Cascade", owner: "Vendor Desk", detail: "Trigger processor deletion tickets" },
      { label: "04 Closure Proof", owner: "Data Principal", detail: "Log completed erasure timestamp" },
    ],
  },
  grievance: {
    description:
      "Maintain an internal grievance resolution log prior to any Data Protection Board reference (Section 13).",
    steps: [
      { label: "01 Ticket Intake", owner: "Grievance Officer", detail: "Timestamp category & SLA" },
      { label: "02 Root Triage", owner: "Control Owner", detail: "Inspect linked notice & flow" },
      { label: "03 Remediation", owner: "Operations", detail: "Update suppression or config" },
      { label: "04 Signed Close", owner: "DPO / Counsel", detail: "Deliver auditable resolution" },
    ],
  },
};

const BREACH_STEPS = [
  { code: "01 DETECT", title: "Signal & Triage", detail: "Correlate unauthorized access alerts and asset tags." },
  { code: "02 SCOPE", title: "Principal Impact", detail: "Identify affected stores from the processing register." },
  { code: "03 CONTAIN", title: "Isolate & Rotate", detail: "Revoke tokens and log timestamped containment steps." },
  { code: "04 COUNSEL", title: "Legal Decision Gate", detail: "Deliver structured timeline to qualified legal counsel." },
  { code: "05 RECORD", title: "Sec 8(6) Notice Log", detail: "Archive Board and Data Principal intimation records." },
];

export const DpdpOverviewSection: React.FC = () => {
  return (
    <section
      aria-labelledby="dpdp-overview-heading"
      className="w-full py-12 sm:py-14 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
              Data Fiduciary Challenge
            </span>
            <h2
              id="dpdp-overview-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
            >
              Operationalizing DPDP Act 2023 Beyond Static Policies
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-md">
            Replace disconnected spreadsheets with connected notice, processor, rights, and safeguard tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
          {DPDP_CHALLENGES.map((item) => (
            <div
              key={item.code}
              className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 space-y-2.5"
            >
              <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] dark:text-[#f7d7b0] block">
                {item.code}
              </span>
              <h3 className="text-base font-bold text-stone-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed flex items-start gap-2">
                <XCircle className="w-3.5 h-3.5 text-[#b8451a] dark:text-[#f15e1c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.problem}</span>
              </p>
              <p className="text-xs text-[#006c4d] dark:text-[#ffec69] font-semibold leading-relaxed flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4d] dark:text-[#2e936f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.fix}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const DpdpDataLifecycleSection: React.FC = () => {
  return (
    <section
      aria-labelledby="dpdp-lifecycle-heading"
      className="w-full py-12 sm:py-16 bg-[#f7d7b0]/20 dark:bg-stone-900/50 border-b border-[#f7d7b0]/80 dark:border-stone-800"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
              Personal Data Lifecycle
            </span>
            <h2
              id="dpdp-lifecycle-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
            >
              Connected Journey From Notice Collection to Verified Erasure
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-md">
            Purpose limits, Section 8(5) safeguards, and revocation events stay synchronized across stores.
          </p>
        </div>

        <div className="relative pt-2">
          <div
            className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-[#f7d7b0] dark:bg-stone-700"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {LIFECYCLE_STAGES.map((stage) => (
              <div key={stage.step} className="space-y-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-4 h-4 rounded-full ring-4 ring-white dark:ring-stone-900 shrink-0 ${stage.dot}`}
                  />
                  <span className={`font-mono text-xs font-bold uppercase ${stage.text}`}>
                    {stage.step} • {stage.clause}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900 dark:text-white">
                  {stage.phase}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {stage.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const DpdpConsentAndInventorySection: React.FC = () => {
  const [activeNotice, setActiveNotice] = useState<NoticeScenario["id"]>("kyc");
  const scenario =
    NOTICE_SCENARIOS.find((n) => n.id === activeNotice) ?? NOTICE_SCENARIOS[0];

  return (
    <section
      aria-labelledby="dpdp-consent-heading"
      className="w-full py-12 sm:py-16 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-12">
        {/* Consent & Notice Management */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#2e936f] block">
                Consent &amp; Notice Management
              </span>
              <h2
                id="dpdp-consent-heading"
                className="text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight"
              >
                Itemized Notices &amp; Equal-Ease Withdrawal
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="DPDP Notice Scenarios"
              className="divide-y divide-[#f7d7b0] dark:divide-stone-800 border-y border-[#f7d7b0] dark:border-stone-800"
            >
              {NOTICE_SCENARIOS.map((item) => {
                const selected = item.id === activeNotice;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveNotice(item.id)}
                    className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-3 cursor-pointer transition-colors border-l-4 ${
                      selected
                        ? "border-l-[#b8451a] bg-[#f7d7b0]/20 dark:bg-stone-900"
                        : "border-l-transparent hover:bg-stone-50 dark:hover:bg-stone-900/40"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[11px] font-bold text-[#006c4d] dark:text-[#2e936f] block">
                        {item.sectionRef}
                      </span>
                      <span className="text-sm font-bold text-stone-900 dark:text-white">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        selected ? "text-[#b8451a] dark:text-[#f7d7b0]" : "text-stone-400"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-stone-200 dark:border-stone-800 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200 dark:border-stone-800">
              <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
                {scenario.label}
              </h3>
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#f7d7b0]/20 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-700 text-stone-800 dark:text-stone-200">
                {scenario.noticeVersion}
              </span>
            </div>

            <div className="divide-y divide-stone-200 dark:divide-stone-800 text-xs sm:text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="font-mono font-bold uppercase text-stone-500 dark:text-stone-400">
                  Lawful Basis
                </span>
                <span className="sm:col-span-2 font-semibold text-stone-900 dark:text-white">
                  {scenario.basis}
                </span>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="font-mono font-bold uppercase text-stone-500 dark:text-stone-400">
                  Sec 8(7) Retention
                </span>
                <span className="sm:col-span-2 text-stone-700 dark:text-stone-300">
                  {scenario.retentionRule}
                </span>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <span className="font-mono font-bold uppercase text-stone-500 dark:text-stone-400">
                  Sec 6(4) Withdrawal
                </span>
                <span className="sm:col-span-2 text-[#006c4d] dark:text-[#ffec69] font-semibold">
                  {scenario.withdrawalBehavior}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {scenario.artifacts.map((art) => (
                <span
                  key={art}
                  className="inline-flex items-center gap-1.5 font-mono text-xs bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-1.5 rounded-full text-stone-800 dark:text-stone-200"
                >
                  <FileText className="w-3.5 h-3.5 text-[#b8451a] dark:text-[#f7d7b0]" aria-hidden="true" />
                  {art}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200 dark:border-stone-800" />

        {/* Data Inventory & Section 8(5) Safeguards Register */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
                Data Inventory &amp; Processing Register
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5">
                Map Stores Directly to Section 8(5) Safeguards
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#006c4d] dark:text-[#ffec69] font-semibold">
              <Database className="w-4 h-4" aria-hidden="true" />
              Shared Control Mapping Across ISO 27001 &amp; SOC 2
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-stone-300 dark:border-stone-700 font-mono text-[11px] uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 pr-4">Data Store</th>
                  <th className="py-3 px-4">Personal Data Elements</th>
                  <th className="py-3 px-4">Sec 8(5) Safeguards</th>
                  <th className="py-3 px-4">Sec 16 Transfer</th>
                  <th className="py-3 pl-4">Sec 8(7) Retention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-xs sm:text-sm">
                {INVENTORY_ENTRIES.map((row) => (
                  <tr key={row.store} className="align-top">
                    <td className="py-3.5 pr-4">
                      <span className="font-bold text-stone-900 dark:text-white block">
                        {row.store}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#b8451a] dark:text-[#f7d7b0]">
                        {row.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-stone-600 dark:text-stone-300">{row.fields}</td>
                    <td className="py-3.5 px-4 font-medium text-[#006c4d] dark:text-[#ffec69]">{row.safeguard}</td>
                    <td className="py-3.5 px-4 font-mono text-xs text-stone-700 dark:text-stone-300">{row.transferFlag}</td>
                    <td className="py-3.5 pl-4 text-stone-700 dark:text-stone-300">{row.retention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DpdpPrincipalRightsSection: React.FC = () => {
  const [rightMode, setRightMode] = useState<RightMode>("access");
  const currentRight = RIGHTS_WORKFLOWS[rightMode];

  return (
    <section
      aria-labelledby="dpdp-rights-heading"
      className="w-full py-12 sm:py-16 bg-[#f7d7b0]/20 dark:bg-stone-900/50 border-b border-[#f7d7b0]/75 dark:border-stone-800"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#2e936f] block">
              Data Principal Rights Lifecycle
            </span>
            <h2
              id="dpdp-rights-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight"
            >
              Tracked Section 11–13 Request Fulfillment Track
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300">
              {currentRight.description}
            </p>
          </div>

          <div role="tablist" aria-label="Data Principal Rights Modes" className="flex flex-wrap gap-2">
            {(["access", "erasure", "grievance"] as RightMode[]).map((mode) => {
              const active = rightMode === mode;
              const label =
                mode === "access"
                  ? "Sec 11 Access"
                  : mode === "erasure"
                  ? "Sec 12 Erasure"
                  : "Sec 13 Grievance";
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRightMode(mode)}
                  className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                    active
                      ? "bg-[#006c4d] text-white"
                      : "bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 border border-stone-200 dark:border-stone-700 hover:border-[#006c4d]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative pt-3">
          <div
            className="hidden lg:block absolute top-6 left-0 right-0 h-0.5 bg-[#2e936f]/30 dark:bg-stone-700"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {currentRight.steps.map((s) => (
              <div key={s.label} className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#2e936f] ring-4 ring-white dark:ring-stone-900 shrink-0" />
                  <span className="font-mono text-xs font-bold text-[#006c4d] dark:text-[#ffec69]">
                    {s.label}
                  </span>
                </div>
                <p className="text-sm font-bold text-stone-900 dark:text-white">{s.owner}</p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {s.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const DpdpProcessorGovernanceSection: React.FC = () => {
  return (
    <section
      aria-labelledby="dpdp-processor-heading"
      className="w-full py-12 sm:py-16 bg-white dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-8">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
            Processor Governance • Sections 8(1)–8(5)
          </span>
          <h2
            id="dpdp-processor-heading"
            className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
          >
            Align Data Fiduciary Accountability Across Third-Party Processors
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
          <div className="py-6 lg:pr-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <Building2 className="w-5 h-5 text-[#b8451a] dark:text-[#f7d7b0]" aria-hidden="true" />
              <h3 className="text-lg font-extrabold text-stone-900 dark:text-white">
                Data Fiduciary Oversight • Sec 8(1)–8(2)
              </h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] dark:text-[#2e936f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Require valid signed DPAs prior to onboarding external data processors.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] dark:text-[#2e936f] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Track Section 8(5) safeguard proof including ISO 27001 or SOC 2 status.</span>
              </li>
            </ul>
          </div>

          <div className="py-6 lg:pl-8 space-y-3">
            <div className="flex items-center gap-2.5">
              <RefreshCw className="w-5 h-5 text-[#006c4d] dark:text-[#ffec69]" aria-hidden="true" />
              <h3 className="text-lg font-extrabold text-stone-900 dark:text-white">
                Processor Cascade &amp; Deletion • Sec 8(7)
              </h3>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#b8451a] dark:text-[#f7d7b0] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Propagate consent revocation and Section 12 erasure tickets to sub-processors.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#b8451a] dark:text-[#f7d7b0] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Log end-of-contract data deletion attestations with scheduled annual reviews.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DpdpBreachAndAccountabilitySection: React.FC = () => {
  return (
    <section
      aria-labelledby="dpdp-breach-heading"
      className="w-full py-12 sm:py-16 bg-[#f7d7b0]/20 dark:bg-stone-900/50 border-b border-[#f7d7b0]/75 dark:border-stone-800"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-12">
        {/* Breach Response Timeline */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
                Breach Response Timeline • Section 8(6)
              </span>
              <h2
                id="dpdp-breach-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Coordinated Incident Escalation &amp; Legal Gate
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300">
              <AlertTriangle className="w-3.5 h-3.5 text-[#b8451a] dark:text-[#f7d7b0]" aria-hidden="true" />
              External legal counsel guides statutory Board notifications
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-[#f7d7b0] dark:divide-stone-800 border-y border-[#f7d7b0] dark:border-stone-800 bg-white/80 dark:bg-stone-950/60">
            {BREACH_STEPS.map((b) => (
              <div key={b.code} className="p-4 space-y-1">
                <span className="font-mono text-[11px] font-bold text-[#b8451a] dark:text-[#f7d7b0] block">
                  {b.code}
                </span>
                <p className="text-sm font-bold text-stone-900 dark:text-white">{b.title}</p>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Tier Accountability */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-stone-900 dark:text-white tracking-tight">
            Clear Organizational Accountability Boundaries
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            <div className="py-4 md:pr-6 space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#006c4d] dark:text-[#ffec69]">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>DPO &amp; PRIVACY LEAD</span>
              </div>
              <p className="text-sm font-bold text-stone-900 dark:text-white">
                Notice Approval, Grievances &amp; SDF Oversight
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-300">
                Approves notice revisions, SLA queues, and Significant Data Fiduciary DPIA schedules.
              </p>
            </div>

            <div className="py-4 md:px-6 space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#b8451a] dark:text-[#f7d7b0]">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>SECURITY &amp; ENGINEERING</span>
              </div>
              <p className="text-sm font-bold text-stone-900 dark:text-white">
                Section 8(5) Controls &amp; Processor Register
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-300">
                Maintains encryption, access checks, and deletion tickets mapped to ISO/SOC 2.
              </p>
            </div>

            <div className="py-4 md:pl-6 space-y-1.5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-stone-800 dark:text-stone-200">
                <Scale className="w-4 h-4 text-[#006c4d] dark:text-[#2e936f]" aria-hidden="true" />
                <span>LEGAL COUNSEL GATE</span>
              </div>
              <p className="text-sm font-bold text-stone-900 dark:text-white">
                Statutory Interpretation &amp; Filings
              </p>
              <p className="text-xs text-stone-600 dark:text-stone-300">
                Advises on Act obligations, reportable incidents, and Data Protection Board filings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
