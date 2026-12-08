"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  GitBranch,
  FileCheck2,
  UserCheck,
  ShieldCheck,
  Compass,
} from "lucide-react";

type AnnexKey = "A5" | "A6" | "A7" | "A8";

interface AnnexTheme {
  id: AnnexKey;
  code: string;
  name: string;
  count: number;
  sharePct: number;
  barColor: string;
  ownerRole: string;
  cadence: string;
  summary: string;
  clauses: { ref: string; title: string; soaStatus: string; rationale: string }[];
  evidenceIds: string[];
}

const ISO_FRICTION = [
  {
    code: "01 STATIC SOA SHEETS",
    title: "Statement of Applicability Drifts Post-Save",
    problem: "Excel SoA matrices fall out of sync whenever cloud policies or vendor stacks change.",
    fix: "Live SoA links directly to operational controls, rationales, and owner reviews.",
  },
  {
    code: "02 ANNUAL AUDIT SCRAMBLE",
    title: "Evidence Collected Only Before Surveillance",
    problem: "Chasing screenshots over Slack 48 hours before Stage 2 creates non-conformities.",
    fix: "30/60/90-day cadences keep Clause 9 internal audit evidence current year-round.",
  },
  {
    code: "03 SILOED RISK REGISTERS",
    title: "Duplicate Effort Across ISO 27001 & SOC 2",
    problem: "Teams re-map the same encryption and access controls separately per framework.",
    fix: "Map controls once across Annex A, SOC 2, ISO 42001, GDPR, and DPDP Act 2023.",
  },
];

const ANNEX_THEMES: AnnexTheme[] = [
  {
    id: "A5",
    code: "A.5 Organizational",
    name: "Policies, Roles, Suppliers & Governance",
    count: 37,
    sharePct: 40,
    barColor: "#2e936f",
    ownerRole: "CISO / Governance Lead",
    cadence: "Annual Policy + Quarterly Supplier Checks",
    summary:
      "Governs information security policies, asset ownership, segregation of duties, threat intelligence, and third-party supplier agreements across your ISMS.",
    clauses: [
      { ref: "A.5.1", title: "Policies for Information Security", soaStatus: "Included", rationale: "Baseline governance sign-off" },
      { ref: "A.5.15", title: "Access Control Policy & Matrix", soaStatus: "Included", rationale: "Mitigates RSK-004 unauthorized access" },
      { ref: "A.5.19", title: "Supplier Relationships Security", soaStatus: "Included", rationale: "Tracks cloud & SaaS DPAs" },
      { ref: "A.5.24", title: "Incident Management Planning", soaStatus: "Included", rationale: "Defines triage & escalation" },
    ],
    evidenceIds: ["ev-isms-policy-signoff", "ev-supplier-risk-register", "ev-iam-access-matrix"],
  },
  {
    id: "A6",
    code: "A.6 People",
    name: "Screening, Terms & Security Awareness",
    count: 8,
    sharePct: 9,
    barColor: "#006c4d",
    ownerRole: "People Operations & Security",
    cadence: "Onboarding + Annual Training Refresh",
    summary:
      "Establishes pre-employment verification, contractual security responsibilities, remote-working practices, and confidential security event reporting.",
    clauses: [
      { ref: "A.6.1", title: "Background Screening", soaStatus: "Included", rationale: "HR onboarding gate prior to IdP creation" },
      { ref: "A.6.2", title: "Terms & Conditions of Employment", soaStatus: "Included", rationale: "Signed confidentiality agreements" },
      { ref: "A.6.3", title: "Security Awareness & Training", soaStatus: "Included", rationale: "Recurring annual attestation log" },
      { ref: "A.6.7", title: "Remote Working Safeguards", soaStatus: "Included", rationale: "Endpoint MDM & encrypted transport" },
    ],
    evidenceIds: ["ev-hr-onboarding-check", "ev-annual-security-training", "ev-remote-mdm-policy"],
  },
  {
    id: "A7",
    code: "A.7 Physical",
    name: "Perimeters, Facility Entry & Equipment",
    count: 14,
    sharePct: 15,
    barColor: "#fab60a",
    ownerRole: "Workplace & Infrastructure Lead",
    cadence: "Quarterly Access Badge & Media Audit",
    summary:
      "Addresses office physical perimeters, entry badge controls, clear-desk guidelines, and media sanitization—supporting documented exclusions where cloud-only.",
    clauses: [
      { ref: "A.7.1", title: "Physical Security Perimeters", soaStatus: "Included / Scoped", rationale: "Office HQ badge zone; DC excluded (cloud)" },
      { ref: "A.7.4", title: "Physical Security Monitoring", soaStatus: "Excluded (Cloud DC)", rationale: "Reliance on Tier-1 cloud IaaS SOC 2" },
      { ref: "A.7.7", title: "Clear Desk & Clear Screen", soaStatus: "Included", rationale: "Screen lock policy via MDM" },
      { ref: "A.7.14", title: "Secure Disposal of Equipment", soaStatus: "Included", rationale: "Certified wipe before asset reuse" },
    ],
    evidenceIds: ["ev-hq-badge-audit", "ev-cloud-iaas-soa-exclusion", "ev-media-disposal-cert"],
  },
  {
    id: "A8",
    code: "A.8 Technological",
    name: "Endpoints, Cryptography, CVEs & Backups",
    count: 34,
    sharePct: 36,
    barColor: "#f15e1c",
    ownerRole: "Platform Engineering & SecOps",
    cadence: "30 / 60 / 90-Day Technical Checks",
    summary:
      "Covers privileged access, malware defense, technical vulnerability patching, KMS cryptography, log monitoring, backups, and secure SDLC change controls.",
    clauses: [
      { ref: "A.8.5", title: "Secure Authentication & MFA", soaStatus: "Included", rationale: "Hardware MFA & SSO enforced" },
      { ref: "A.8.8", title: "Technical Vulnerability Management", soaStatus: "Included", rationale: "Tracked CVE remediation SLAs" },
      { ref: "A.8.13", title: "Information Backup & Recovery", soaStatus: "Included", rationale: "Scheduled restore test logs" },
      { ref: "A.8.24", title: "Use of Cryptography & KMS", soaStatus: "Included", rationale: "AES-256 at rest & TLS 1.3" },
    ],
    evidenceIds: ["ev-mfa-idp-enforcement", "ev-cve-patch-sla", "ev-backup-restore-drill"],
  },
];

interface IsoRiskFlow {
  assetId: string;
  assetName: string;
  riskId: string;
  treatment: "Mitigate" | "Transfer" | "Accept";
  likelihood: number;
  impact: number;
  crosswalk: { framework: string; clause: string; colorClass: string }[];
}

const RISK_FLOWS: IsoRiskFlow[] = [
  {
    assetId: "AST-PRD-01",
    assetName: "Production Cloud & Customer Database",
    riskId: "RSK-018 • Unencrypted Data-at-Rest or Key Drift",
    treatment: "Mitigate",
    likelihood: 2,
    impact: 4,
    crosswalk: [
      { framework: "ISO/IEC 27001:2022", clause: "A.8.24 / A.5.15", colorClass: "text-[#006c4d]" },
      { framework: "SOC 2 Security", clause: "CC6.1 / CC6.6", colorClass: "text-[#b8451a]" },
      { framework: "India DPDP Act 2023", clause: "Section 8(5)", colorClass: "text-stone-900" },
      { framework: "HIPAA Security Rule", clause: "§164.312(a)(2)", colorClass: "text-[#b8451a]" },
    ],
  },
  {
    assetId: "AST-CI-04",
    assetName: "Source Repository & Release Pipelines",
    riskId: "RSK-023 • Unreviewed Code Pushed to Production",
    treatment: "Mitigate",
    likelihood: 1,
    impact: 4,
    crosswalk: [
      { framework: "ISO/IEC 27001:2022", clause: "A.8.32 / A.8.25", colorClass: "text-[#006c4d]" },
      { framework: "SOC 2 Change Mgmt", clause: "CC8.1 / PI1.2", colorClass: "text-[#b8451a]" },
      { framework: "ISO/IEC 42001 AIMS", clause: "B.6 Lifecycle", colorClass: "text-stone-900" },
      { framework: "GDPR Article 32", clause: "Integrity Test", colorClass: "text-[#b8451a]" },
    ],
  },
  {
    assetId: "AST-VND-09",
    assetName: "Third-Party SaaS Sub-Processors",
    riskId: "RSK-031 • Upstream Supplier Control Gap",
    treatment: "Transfer",
    likelihood: 2,
    impact: 3,
    crosswalk: [
      { framework: "ISO/IEC 27001:2022", clause: "A.5.19 / A.5.21", colorClass: "text-[#006c4d]" },
      { framework: "SOC 2 Vendor Risk", clause: "CC9.2", colorClass: "text-[#b8451a]" },
      { framework: "India DPDP Act 2023", clause: "Section 8(2)", colorClass: "text-stone-900" },
      { framework: "HIPAA Associates", clause: "§164.314 BAA", colorClass: "text-[#b8451a]" },
    ],
  },
];

const PDCA_STAGES = [
  {
    phase: "01 PLAN • CLAUSES 4–6",
    title: "Define Scope, Assets & 5×5 Risks",
    detail: "Set ISMS boundaries, register organizational assets, and score threats with owners.",
    dot: "bg-[#2e936f]",
  },
  {
    phase: "02 DO • CLAUSES 7–8",
    title: "Map 93 Controls & Living SoA",
    detail: "Document Annex A inclusions, justified exclusions, and human-approved treatments.",
    dot: "bg-[#f15e1c]",
  },
  {
    phase: "03 CHECK • CLAUSE 9",
    title: "Rolling 30/60/90d & Internal Audit",
    detail: "Monitor recurring evidence checks, internal audit findings, and management reviews.",
    dot: "bg-[#fab60a]",
  },
  {
    phase: "04 ACT • CLAUSE 10",
    title: "CAPA Fixes & Accredited Body Prep",
    detail: "Track non-conformity remediation ahead of Stage 1 and Stage 2 external body audits.",
    dot: "bg-[#006c4d]",
  },
];

export const IsoOverviewSection: React.FC = () => {
  return (
    <section
      aria-labelledby="iso-overview-heading"
      className="w-full py-12 sm:py-14 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              The ISMS Operational Shift
            </span>
            <h2
              id="iso-overview-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5"
            >
              Continuous ISMS Governance Instead of Spreadsheet Audits
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md">
            Keep your Risk Register, 93 Annex A controls, and Statement of Applicability synchronized throughout surveillance cycles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 border-y border-stone-200">
          {ISO_FRICTION.map((item) => (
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

export const IsoAnnexAExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<AnnexKey>("A5");
  const activeTheme = ANNEX_THEMES.find((t) => t.id === selectedId) ?? ANNEX_THEMES[0];

  return (
    <section
      aria-labelledby="iso-annex-heading"
      className="w-full py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              ISO/IEC 27001:2022 Annex A Explorer
            </span>
            <h2
              id="iso-annex-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              All 93 Annex A Controls Structured Into Four Themes
            </h2>
          </div>

          {/* 93-Control Proportional Visual Strip */}
          <div className="w-full lg:w-96 space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] font-bold text-stone-600">
              <span>93 TOTAL ANNEX A CONTROLS</span>
              <span className="text-[#006c4d]">{activeTheme.code} ({activeTheme.count})</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden flex gap-0.5 bg-stone-100 border border-stone-200">
              {ANNEX_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedId(t.id)}
                  aria-label={`Select ${t.code} (${t.count} controls)`}
                  style={{
                    width: `${t.sharePct}%`,
                    backgroundColor: t.barColor,
                    opacity: t.id === selectedId ? 1 : 0.35,
                  }}
                  className="h-full transition-opacity cursor-pointer"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Selector */}
          <div
            role="tablist"
            aria-label="ISO 27001 Annex A Domains"
            className="lg:col-span-5 divide-y divide-stone-200 border-y border-stone-200"
          >
            {ANNEX_THEMES.map((theme) => {
              const selected = theme.id === selectedId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedId(theme.id)}
                  className={`w-full text-left py-4 px-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors border-l-4 ${
                    selected
                      ? "border-l-[#2e936f] bg-[#f7d7b0]/20"
                      : "border-l-transparent hover:bg-stone-50"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#006c4d]">
                        {theme.code}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#b8451a]">
                        • {theme.count} Controls
                      </span>
                    </div>
                    <p className="text-sm font-bold text-stone-900 truncate mt-0.5">
                      {theme.name}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${selected ? "text-[#006c4d]" : "text-stone-400"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Open SoA Detail */}
          <div className="lg:col-span-7 lg:pl-8 lg:border-l border-stone-200 space-y-6">
            <div className="pb-4 border-b border-stone-200 space-y-1.5">
              <span className="font-mono text-xs font-bold uppercase text-[#b8451a]">
                Statement of Applicability Preview • {activeTheme.count} Controls
              </span>
              <h3 className="text-2xl font-extrabold text-stone-900 tracking-tight">
                {activeTheme.code}: {activeTheme.name}
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">{activeTheme.summary}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-4 border-b border-stone-200">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-stone-500 block">
                  Domain Owner
                </span>
                <span className="text-sm font-bold text-stone-900 mt-0.5 block">
                  {activeTheme.ownerRole}
                </span>
              </div>
              <div>
                <span className="font-mono text-[11px] font-bold uppercase text-stone-500 block">
                  Clause 9 Review Cadence
                </span>
                <span className="text-sm font-bold text-[#006c4d] mt-0.5 block">
                  {activeTheme.cadence}
                </span>
              </div>
            </div>

            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {activeTheme.clauses.map((c) => (
                <div
                  key={c.ref}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 items-center gap-2"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#b8451a] shrink-0">
                      {c.ref}
                    </span>
                    <span className="text-sm font-bold text-stone-900">{c.title}</span>
                  </div>
                  <div className="sm:col-span-3">
                    <span className="font-mono text-[11px] font-bold text-[#006c4d]">
                      {c.soaStatus}
                    </span>
                  </div>
                  <div className="sm:col-span-4 text-xs text-stone-600 sm:text-right">
                    {c.rationale}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {activeTheme.evidenceIds.map((ev) => (
                <span
                  key={ev}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-stone-800 bg-stone-50 border border-stone-200 px-3 py-1.5 rounded-full"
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

export const IsoRiskToSoACrosswalkSection: React.FC = () => {
  const [flowIdx, setFlowIdx] = useState(0);
  const current = RISK_FLOWS[flowIdx];
  const score = current.likelihood * current.impact;

  return (
    <section
      aria-labelledby="iso-crosswalk-heading"
      className="w-full py-12 sm:py-16 bg-[#f7d7b0]/20 border-b border-[#f7d7b0]/80"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              5×5 Asset Risk Treatment &amp; Multi-Standard Crosswalk
            </span>
            <h2
              id="iso-crosswalk-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Connect Asset Risks to Annex A &amp; Overlapping Frameworks
            </h2>
          </div>

          <div role="tablist" aria-label="ISO asset risk selector" className="flex flex-wrap gap-2">
            {RISK_FLOWS.map((r, i) => {
              const active = i === flowIdx;
              return (
                <button
                  key={r.assetId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFlowIdx(i)}
                  className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                    active
                      ? "bg-[#006c4d] text-white"
                      : "bg-white text-stone-800 border border-[#f7d7b0] hover:border-[#006c4d]"
                  }`}
                >
                  {r.assetId}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 border-y border-[#f7d7b0]">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#006c4d]">
              <GitBranch className="w-4 h-4 text-[#f15e1c]" aria-hidden="true" />
              <span>{current.assetId} • Treatment: {current.treatment}</span>
            </div>
            <h3 className="text-xl font-extrabold text-stone-900">{current.assetName}</h3>
            <p className="font-mono text-xs text-stone-600">{current.riskId}</p>
            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-[#ffec69]/70 text-stone-900 font-bold border border-[#fab60a]/50">
                Residual 5×5 Score: {score} ({current.likelihood}×{current.impact})
              </span>
              <span className="inline-flex items-center gap-1 text-[#b8451a] font-semibold">
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Owner Treatment Sign-Off
              </span>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-2 justify-center">
            <svg viewBox="0 0 110 170" className="w-24 h-36 overflow-visible" aria-hidden="true">
              <path d="M0 85 C40 85 52 20 110 20" fill="none" stroke="#2e936f" strokeWidth="2.5" />
              <path d="M0 85 C40 85 52 62 110 62" fill="none" stroke="#f15e1c" strokeWidth="2.5" />
              <path d="M0 85 C40 85 52 108 110 108" fill="none" stroke="#fab60a" strokeWidth="2.5" />
              <path d="M0 85 C40 85 52 150 110 150" fill="none" stroke="#b8451a" strokeWidth="2" />
              <circle cx="40" cy="85" r="8" fill="#ffffff" stroke="#2e936f" strokeWidth="2.5" />
            </svg>
          </div>

          <div className="lg:col-span-5 divide-y divide-[#f7d7b0]">
            {current.crosswalk.map((cw) => (
              <div key={cw.framework} className="py-3 flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-stone-900">{cw.framework}</span>
                <span className={`font-mono text-xs font-bold shrink-0 ${cw.colorClass}`}>
                  {cw.clause}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const IsoLifecycleAndAuditSection: React.FC = () => {
  return (
    <section
      aria-labelledby="iso-lifecycle-heading"
      className="w-full py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-14">
        {/* PDCA Implementation Lifecycle */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                ISO 27001 Clauses 4–10 Implementation Cycle
              </span>
              <h2
                id="iso-lifecycle-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-0.5"
              >
                PDCA Governance Rhythm Through Surveillance Audits
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-stone-600">
              <Compass className="w-4 h-4 text-[#006c4d]" aria-hidden="true" />
              Internal audit workpapers organized year-round
            </span>
          </div>

          <div className="relative pt-2">
            <div
              className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-stone-200"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {PDCA_STAGES.map((stage) => (
                <div key={stage.phase} className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className={`w-4 h-4 rounded-full ring-4 ring-white shrink-0 ${stage.dot}`} />
                    <span className="font-mono text-xs font-bold uppercase text-[#b8451a]">
                      {stage.phase}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-stone-900">{stage.title}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200" />

        {/* Governance Split: Internal ISMS Team vs Accredited Body */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-stone-200 border-y border-stone-200">
          <div className="py-6 lg:pr-8 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#b8451a]">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>Your ISMS Team Inside OMNiGRC</span>
            </div>
            <h3 className="text-lg font-extrabold text-stone-900">
              Asset Risk, Annex A Mapping &amp; Clause 9 Readiness
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Maintain asset inventories, 5×5 threat scoring, and risk treatment approvals.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Keep the 93-control Statement of Applicability aligned with real evidence links.</span>
              </li>
            </ul>
          </div>

          <div className="py-6 lg:pl-8 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[#006c4d]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Accredited Certification Body</span>
            </div>
            <h3 className="text-lg font-extrabold text-stone-900">
              Stage 1, Stage 2 &amp; Official Certificate Issuance
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Reviews your scoped SoA documentation and samples evidence independent of OMNiGRC.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Conducts accredited conformity assessments and issues ISO/IEC 27001 certification.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
