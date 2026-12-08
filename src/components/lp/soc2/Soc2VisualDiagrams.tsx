"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ArrowRight,
  GitBranch,
  FileCheck2,
  UserCheck,
  Clock,
  ShieldCheck,
  XCircle,
} from "lucide-react";

type TscKey = "security" | "availability" | "processing" | "confidentiality" | "privacy";

interface TscScopeItem {
  id: TscKey;
  code: string;
  name: string;
  required?: boolean;
  summary: string;
  scopeNote: string;
  ownerRole: string;
  cadence: string;
  evidenceExamples: string[];
  clauses: { ref: string; title: string; focus: string }[];
}

const OVERVIEW_FRICTION = [
  {
    code: "01 OBSERVATION GAPS",
    title: "Point-in-Time Snapshots Fail Type II",
    problem: "Missing one quarterly access review risks a 6–12 month audit window.",
    fix: "30/60/90-day owner cadences keep continuous testing visible.",
  },
  {
    code: "02 EVIDENCE SPRAWL",
    title: "Disconnected Folders & Chat Threads",
    problem: "Ad-hoc screenshots lack owner timestamps and criterion links.",
    fix: "External URI workpaper index links each proof record directly to CC1–CC9.",
  },
  {
    code: "03 TRUSTWORTHY SIGN-OFF",
    title: "No Unratified Black-Box Automation",
    problem: "CPAs reject generic auto-pilot claims lacking human accountability.",
    fix: "AI suggests mappings; designated compliance owners approve every record.",
  },
];

const TSC_SCOPES: TscScopeItem[] = [
  {
    id: "security",
    code: "CC1 – CC9",
    name: "Security (Common Criteria)",
    required: true,
    summary:
      "Mandatory core across every SOC 2 report—governance, 5×5 risk, logical access, system monitoring, change management, and vendor oversight.",
    scopeNote: "Core Required Baseline",
    ownerRole: "CISO / Security Operations",
    cadence: "30 / 60 / 90-Day Rolling",
    evidenceExamples: [
      "ev-okta-mfa-enforcement",
      "ev-cve-remediation-log",
      "ev-prod-branch-approvals",
    ],
    clauses: [
      { ref: "CC1–CC5", title: "Governance & Risk", focus: "Policies, ownership & 5×5 asset risk" },
      { ref: "CC6.1–6.8", title: "Logical Access", focus: "SSO, MFA, RBAC & offboarding SLAs" },
      { ref: "CC7.1–7.5", title: "Operations & Response", focus: "CVE scanning & incident triage" },
      { ref: "CC8–CC9", title: "Change & Vendors", focus: "Peer PR checks & third-party reviews" },
    ],
  },
  {
    id: "availability",
    code: "A1.1 – A1.3",
    name: "Availability",
    summary:
      "Production uptime targets, capacity alerting, multi-region backups, and tested disaster-recovery failover.",
    scopeNote: "Optional — SaaS SLA Core",
    ownerRole: "VP Engineering / SRE Lead",
    cadence: "Quarterly Failover Drills",
    evidenceExamples: [
      "ev-dr-failover-tabletop",
      "ev-backup-restore-test",
      "ev-capacity-alert-policy",
    ],
    clauses: [
      { ref: "A1.1", title: "Capacity Monitoring", focus: "Utilization thresholds & latency alerts" },
      { ref: "A1.2", title: "Backup & Recovery", focus: "Cross-region immutable backups" },
      { ref: "A1.3", title: "Failover Testing", focus: "Scheduled drills & recovery sign-off" },
    ],
  },
  {
    id: "processing",
    code: "PI1.1 – PI1.5",
    name: "Processing Integrity",
    summary:
      "Verifies billing, settlement, and compute pipelines run accurately, completely, and with authorized exception handling.",
    scopeNote: "Optional — FinTech & Data",
    ownerRole: "Platform & Data Engineering",
    cadence: "Continuous Pipeline Checks",
    evidenceExamples: [
      "ev-etl-reconciliation-log",
      "ev-schema-validation-gate",
      "ev-batch-deadletter-audit",
    ],
    clauses: [
      { ref: "PI1.2", title: "Input Validation", focus: "Schema validation & API controls" },
      { ref: "PI1.3", title: "Processing Accuracy", focus: "Automated job reconciliation" },
      { ref: "PI1.4", title: "Output Completeness", focus: "Exception queue closure logs" },
    ],
  },
  {
    id: "confidentiality",
    code: "C1.1 – C1.2",
    name: "Confidentiality",
    summary:
      "Classified commercial assets, customer secrets, KMS key rotation, and verified post-retention disposal.",
    scopeNote: "Optional — Enterprise B2B",
    ownerRole: "Security Architecture",
    cadence: "90-Day Key & Retention Audit",
    evidenceExamples: [
      "ev-kms-key-rotation-policy",
      "ev-tenant-disposal-cert",
      "ev-encryption-baseline",
    ],
    clauses: [
      { ref: "C1.1", title: "Asset Classification", focus: "KMS encryption & access boundaries" },
      { ref: "C1.2", title: "Secure Disposal", focus: "Verified sanitization on offboarding" },
    ],
  },
  {
    id: "privacy",
    code: "P1.0 – P8.0",
    name: "Privacy",
    summary:
      "Notice, consent choice, retention limits, and data subject access aligned alongside GDPR and India DPDP Act 2023.",
    scopeNote: "Optional — PII Applications",
    ownerRole: "Privacy Officer / Legal",
    cadence: "90-Day Notice & DSAR Check",
    evidenceExamples: [
      "ev-privacy-notice-versioning",
      "ev-dsar-fulfillment-ledger",
      "ev-processor-consent-log",
    ],
    clauses: [
      { ref: "P1–P3", title: "Notice & Choice", focus: "Consent records & purpose bounds" },
      { ref: "P4–P6", title: "Retention & Access", focus: "DSAR requests & verified erasure" },
      { ref: "P7–P8", title: "Processor Oversight", focus: "Sub-processor security checks" },
    ],
  },
];

interface CrosswalkControl {
  id: string;
  controlTitle: string;
  riskId: string;
  riskSeverity: string;
  targets: { framework: string; clause: string; textClass: string }[];
}

const CROSSWALK_CONTROLS: CrosswalkControl[] = [
  {
    id: "CTRL-IAM-01",
    controlTitle: "Enforce SSO, Hardware MFA & 90-Day Access Review",
    riskId: "RSK-009 • Unauthorized Privileged Access",
    riskSeverity: "Residual: Low (2×2)",
    targets: [
      { framework: "SOC 2 Security", clause: "CC6.1 / CC6.2", textClass: "text-[#b8451a]" },
      { framework: "ISO/IEC 27001:2022", clause: "Annex A.8.5", textClass: "text-[#006c4d]" },
      { framework: "HIPAA Security Rule", clause: "§164.312(a)", textClass: "text-stone-900" },
      { framework: "India DPDP Act 2023", clause: "Section 8(5)", textClass: "text-[#b8451a]" },
    ],
  },
  {
    id: "CTRL-VULN-02",
    controlTitle: "Container CVE Scanning & Critical Patch SLA",
    riskId: "RSK-014 • Unpatched Production Dependency",
    riskSeverity: "Residual: Low (1×3)",
    targets: [
      { framework: "SOC 2 Security", clause: "CC7.1 / CC7.2", textClass: "text-[#b8451a]" },
      { framework: "ISO/IEC 27001:2022", clause: "Annex A.8.8", textClass: "text-[#006c4d]" },
      { framework: "GDPR Security", clause: "Article 32(1)", textClass: "text-stone-900" },
      { framework: "ISO/IEC 42001", clause: "Annex B.6", textClass: "text-[#b8451a]" },
    ],
  },
  {
    id: "CTRL-CHG-03",
    controlTitle: "Protected Branch Rules & Peer PR Approvals",
    riskId: "RSK-021 • Unreviewed Production Deployment",
    riskSeverity: "Residual: Low (1×2)",
    targets: [
      { framework: "SOC 2 Security", clause: "CC8.1", textClass: "text-[#b8451a]" },
      { framework: "ISO/IEC 27001:2022", clause: "Annex A.8.32", textClass: "text-[#006c4d]" },
      { framework: "SOC 2 Processing", clause: "PI1.2 / PI1.3", textClass: "text-stone-900" },
      { framework: "HIPAA Integrity", clause: "§164.312(c)", textClass: "text-[#b8451a]" },
    ],
  },
];

const MATRIX_ROWS = [5, 4, 3, 2, 1];
const MATRIX_COLS = [1, 2, 3, 4, 5];

function getHeatCellClass(score: number, active: boolean) {
  if (active) {
    return "bg-[#b8451a] text-white ring-2 ring-stone-900 font-extrabold";
  }
  if (score >= 16) return "bg-[#f15e1c]/25 text-stone-900 border border-[#f15e1c]/45 font-bold";
  if (score >= 10) return "bg-[#fab60a]/30 text-stone-900 border border-[#fab60a]/55 font-semibold";
  if (score >= 5) return "bg-[#ffec69]/55 text-stone-900 border border-[#fab60a]/35 font-medium";
  return "bg-[#2e936f]/15 text-[#006c4d] border border-[#2e936f]/30 font-medium";
}

export const Soc2OverviewSection: React.FC = () => {
  return (
    <section
      aria-labelledby="soc2-overview-heading"
      className="w-full py-12 sm:py-14 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              The Type II Operational Challenge
            </span>
            <h2
              id="soc2-overview-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5"
            >
              Continuous 6–12 Month Assurance Over Audit-Week Scrambles
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md">
            SOC 2 Type II tests operating effectiveness across time—not point-in-time exports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 border-y border-stone-200">
          {OVERVIEW_FRICTION.map((item) => (
            <div
              key={item.code}
              className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 space-y-2.5"
            >
              <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] block">
                {item.code}
              </span>
              <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
              <p className="text-xs text-stone-600 leading-relaxed flex items-start gap-2">
                <XCircle className="w-3.5 h-3.5 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.problem}</span>
              </p>
              <p className="text-xs text-[#006c4d] font-semibold leading-relaxed flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.fix}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Soc2ScopeExplorer: React.FC = () => {
  const [activeKey, setActiveKey] = useState<TscKey>("security");
  const activeScope = TSC_SCOPES.find((s) => s.id === activeKey) ?? TSC_SCOPES[0];

  return (
    <section
      aria-labelledby="soc2-scope-heading"
      className="w-full py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Rail: Interactive TSC Selector */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a]">
                Trust Services Criteria Scope
              </span>
              <h2
                id="soc2-scope-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-tight"
              >
                Tailor Criteria to Customer &amp; CPA Expectations
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Trust Services Criteria Categories"
              className="divide-y divide-stone-200 border-y border-stone-200 bg-white"
            >
              {TSC_SCOPES.map((item) => {
                const isSelected = item.id === activeKey;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveKey(item.id)}
                    className={`w-full text-left py-3.5 px-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer border-l-4 ${
                      isSelected
                        ? "border-l-[#f15e1c] bg-[#f7d7b0]/20"
                        : "border-l-transparent hover:bg-stone-50"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#b8451a]">
                          {item.code}
                        </span>
                        {item.required && (
                          <span className="font-mono text-[10px] font-bold uppercase text-[#006c4d]">
                            • Mandatory Base
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-stone-900 truncate mt-0.5">
                        {item.name}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-[#b8451a]" : "text-stone-400"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Open Canvas */}
          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-stone-200 space-y-6">
            <div className="pb-5 border-b border-stone-200 space-y-1.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#006c4d]">
                {activeScope.scopeNote}
              </span>
              <h3 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                {activeScope.code}: {activeScope.name}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed max-w-2xl">
                {activeScope.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-5 border-b border-stone-200">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-stone-500 block">
                  Accountable Owner
                </span>
                <span className="text-base font-bold text-stone-900 mt-0.5 block">
                  {activeScope.ownerRole}
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-stone-500 block">
                  Testing Cadence
                </span>
                <span className="text-base font-bold text-[#006c4d] mt-0.5 block">
                  {activeScope.cadence}
                </span>
              </div>
            </div>

            <div className="divide-y divide-stone-200 border-y border-stone-200 bg-white">
              {activeScope.clauses.map((c) => (
                <div
                  key={c.ref}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#b8451a] w-20 shrink-0">
                      {c.ref}
                    </span>
                    <span className="text-sm font-bold text-stone-900">{c.title}</span>
                  </div>
                  <span className="text-xs text-stone-600 sm:text-right">{c.focus}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeScope.evidenceExamples.map((ev) => (
                <span
                  key={ev}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-stone-800 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-full"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
                  {ev}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Soc2MappingAndRiskSection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedCell, setSelectedCell] = useState<{ l: number; i: number }>({ l: 2, i: 2 });

  const current = CROSSWALK_CONTROLS[selectedIndex];
  const score = selectedCell.l * selectedCell.i;
  const riskBand =
    score >= 16 ? "Critical" : score >= 10 ? "High" : score >= 5 ? "Medium" : "Low";

  return (
    <section
      aria-labelledby="soc2-mapping-heading"
      className="w-full py-12 sm:py-16 bg-white text-stone-900 border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Risk &amp; Control Mapping • Map Once
            </span>
            <h2
              id="soc2-mapping-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Link 5×5 Asset Risks to Cross-Framework Controls
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Canonical control selector">
            {CROSSWALK_CONTROLS.map((ctrl, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={ctrl.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndex(idx)}
                  className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                    active
                      ? "bg-[#b8451a] text-white"
                      : "bg-stone-100 text-stone-800 border border-stone-200 hover:border-[#f15e1c]"
                  }`}
                >
                  {ctrl.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unified Visual Split on White: Crosswalk Graph (7 cols) + 5x5 Matrix (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-6 border-y border-stone-200">
          {/* Left: Interactive Map-Once Crosswalk Flow */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 items-center gap-5">
            <div className="sm:col-span-5 space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#b8451a]">
                <GitBranch className="w-4 h-4 text-[#f15e1c]" aria-hidden="true" />
                {current.id}
              </div>
              <h3 className="text-lg font-extrabold text-stone-900 leading-snug">
                {current.controlTitle}
              </h3>
              <p className="font-mono text-xs text-stone-600">{current.riskId}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
                <span className="text-[#006c4d] font-semibold">{current.riskSeverity}</span>
                <span className="text-stone-400">•</span>
                <span className="inline-flex items-center gap-1 text-[#b8451a]">
                  <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Human Sign-Off
                </span>
              </div>
            </div>

            <div className="hidden sm:flex sm:col-span-2 justify-center">
              <svg viewBox="0 0 90 160" className="w-20 h-36 overflow-visible" aria-hidden="true">
                <path d="M0 80 C34 80 46 20 90 20" fill="none" stroke="#f15e1c" strokeWidth="2.5" />
                <path d="M0 80 C34 80 46 60 90 60" fill="none" stroke="#2e936f" strokeWidth="2.5" />
                <path d="M0 80 C34 80 46 100 90 100" fill="none" stroke="#fab60a" strokeWidth="2.5" />
                <path d="M0 80 C34 80 46 140 90 140" fill="none" stroke="#b8451a" strokeWidth="2" />
                <circle cx="34" cy="80" r="7" fill="#ffffff" stroke="#fab60a" strokeWidth="2.5" />
              </svg>
            </div>

            <div className="sm:col-span-5 divide-y divide-stone-200">
              {current.targets.map((target) => (
                <div
                  key={target.framework}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <span className="text-xs sm:text-sm font-bold text-stone-900">
                    {target.framework}
                  </span>
                  <span className={`font-mono text-xs font-bold shrink-0 ${target.textClass}`}>
                    {target.clause}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive 5x5 Asset Risk Matrix */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l border-stone-200 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase text-[#b8451a]">
                CC3 Interactive 5×5 Risk Score
              </span>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-[#f7d7b0]/40 text-stone-900 border border-[#f7d7b0]">
                {score} ({riskBand})
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="5 by 5 risk matrix">
              {MATRIX_ROWS.map((likelihood) =>
                MATRIX_COLS.map((impact) => {
                  const cellScore = likelihood * impact;
                  const isCurrent =
                    selectedCell.l === likelihood && selectedCell.i === impact;
                  return (
                    <button
                      key={`${likelihood}-${impact}`}
                      type="button"
                      onClick={() => setSelectedCell({ l: likelihood, i: impact })}
                      aria-label={`Likelihood ${likelihood}, Impact ${impact}, Risk Score ${cellScore}`}
                      className={`h-9 rounded text-xs font-mono transition-all cursor-pointer ${getHeatCellClass(
                        cellScore,
                        isCurrent
                      )}`}
                    >
                      {cellScore}
                    </button>
                  );
                })
              )}
            </div>
            <p className="text-xs text-stone-600">
              Simulate inherent vs. residual risk score once controls attenuate asset exposure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const EVIDENCE_MILESTONES = [
  {
    step: "01",
    cadence: "30-Day Monthly",
    title: "Owner Cadence Prompts",
    detail: "Automated alerts prompt IAM, SRE, and SecOps owners before cutoff dates.",
    dot: "bg-[#2e936f]",
  },
  {
    step: "02",
    cadence: "URI Reference Index",
    title: "Linked Workpaper URLs",
    detail: "Attach signed PR URLs, Jira fixes, and cloud config logs cleanly per criterion.",
    dot: "bg-[#f15e1c]",
  },
  {
    step: "03",
    cadence: "CAPA Exception Loop",
    title: "Remediate Drift Early",
    detail: "Flag missed reviews or open CVEs inside your window with logged waivers.",
    dot: "bg-[#fab60a]",
  },
  {
    step: "04",
    cadence: "CPA Read-Only Scope",
    title: "Audit Window Handoff",
    detail: "Share curated, sampled workpapers with zero emailed screenshot zip files.",
    dot: "bg-[#006c4d]",
  },
];

export const Soc2EvidenceLifecycleSection: React.FC = () => {
  return (
    <section
      aria-labelledby="soc2-evidence-heading"
      className="w-full py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              Evidence Lifecycle • Rolling Observation
            </span>
            <h2
              id="soc2-evidence-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5"
            >
              Organized 30 / 60 / 90-Day Audit Period Monitoring
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-stone-600">
            <Clock className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
            Continuous trail ready for Type I or Type II sampling
          </span>
        </div>

        <div className="relative pt-2">
          <div
            className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-stone-200"
            aria-hidden="true"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {EVIDENCE_MILESTONES.map((m) => (
              <div key={m.step} className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className={`w-4 h-4 rounded-full ring-4 ring-white shrink-0 ${m.dot}`} />
                  <span className="font-mono text-xs font-bold uppercase text-[#b8451a]">
                    {m.step} • {m.cadence}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900">{m.title}</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Soc2AuditCollaborationSection: React.FC = () => {
  return (
    <section
      aria-labelledby="soc2-collaboration-heading"
      className="w-full py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Audit Collaboration &amp; Independence
            </span>
            <h2
              id="soc2-collaboration-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5"
            >
              Clear Separation Between Readiness &amp; CPA Attestation
            </h2>
          </div>
          <p className="text-xs text-stone-600 max-w-md">
            Formal SOC 2 Type I and Type II reports are issued solely by an independent AICPA-licensed CPA firm.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-stone-200 border-y border-stone-200 bg-white">
          <div className="py-6 lg:pr-8 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#b8451a]">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>Your Internal Team Inside OMNiGRC</span>
            </div>
            <h3 className="text-lg font-extrabold text-stone-900">
              Continuous Readiness, Mapping &amp; Workpapers
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Map CC1–CC9 controls and approve cross-framework links.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Run 30/60/90-day access, patch, and failover reviews with owners.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Organize structured URI references and track CAPA exceptions.</span>
              </li>
            </ul>
          </div>

          <div className="py-6 lg:pl-8 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#006c4d]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Independent Licensed CPA Firm</span>
            </div>
            <h3 className="text-lg font-extrabold text-stone-900">
              Independent Sampling &amp; Official Opinion Issuance
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Reviews scoped read-only workpapers directly without email chasing.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Performs independent operating-effectiveness tests across sample sets.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Issues the official Type I or Type II attestation report.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
