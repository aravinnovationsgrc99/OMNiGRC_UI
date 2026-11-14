"use client";

import React, { useState } from "react";
import {
  ShieldAlert,
  Activity,
  CheckCircle2,
  Lock,
  Layers,
  FileCheck2,
  Calendar,
  Clock,
  ArrowRight,
  Database,
  KeyRound,
  FileText,
  AlertTriangle,
  RefreshCw,
  ExternalLink,
  Search,
  Filter,
  Check,
} from "lucide-react";

export type FrameworkType = "ISO27001" | "SOC2" | "DPDP";

interface CampaignWorkflowVisualProps {
  framework: FrameworkType;
}

export const CampaignWorkflowVisual: React.FC<CampaignWorkflowVisualProps> = ({
  framework,
}) => {
  const [activeTab, setActiveTab] = useState<"risk" | "mapping" | "board" | "evidence">("board");
  const [selectedControlId, setSelectedControlId] = useState<string>(
    framework === "SOC2" ? "CC6.1" : framework === "DPDP" ? "SEC-08" : "A.8.14"
  );
  const [isSimulatingTest, setIsSimulatingTest] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleRunVerification = () => {
    setIsSimulatingTest(true);
    setTimeout(() => {
      setIsSimulatingTest(false);
      setTestResult("Verified • SHA256 Match");
    }, 800);
  };

  // Framework-specific datasets
  const frameworkData = {
    ISO27001: {
      badge: "ISO/IEC 27001:2022 ISMS Workspace",
      controls: [
        {
          id: "A.8.14",
          name: "Redundancy of Information Processing Facilities",
          domain: "A.8 Technological Controls",
          risk: "RSK-042: Multi-AZ Database Failover Latency",
          cadence: "Monthly Cadence (30d)",
          status: "Action Needed",
          statusColor: "bg-[#f15e1c]/10 text-[#f15e1c] border-[#f15e1c]/30",
          owner: "P. Dev (Platform Lead)",
          evidence: "ev-db-replication-sla.log",
          hash: "sha256:7b21e8d4...330a",
          checklist: [
            "Verify automated multi-AZ replication lag remains < 60s.",
            "Conduct quarterly simulated RDS failover drill.",
            "Record timestamped failover completion certificate in SoA.",
          ],
        },
        {
          id: "A.5.15",
          name: "Access Control & Privileged Authorization",
          domain: "A.5 Organizational Controls",
          risk: "RSK-001: Stale Privileged Credentials",
          cadence: "Bi-Weekly Review (14d)",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#2e936f] border-[#2e936f]/30",
          owner: "R. Chen (SecOps)",
          evidence: "ev-iam-scim-audit.csv",
          hash: "sha256:4a8f9c1b...d902",
          checklist: [
            "Sync active directory SCIM lifecycle triggers with IdP.",
            "Revoke inactive admin tokens exceeding 30-day threshold.",
            "Re-attest break-glass access credentials with CISO sign-off.",
          ],
        },
        {
          id: "A.8.24",
          name: "Use of Cryptography & Key Management",
          domain: "A.8 Technological Controls",
          risk: "RSK-019: Data-at-Rest Exposure Void",
          cadence: "Quarterly Review (90d)",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#2e936f] border-[#2e936f]/30",
          owner: "S. Al-Mansoor (Cloud Arch)",
          evidence: "ev-kms-rotation-audit.json",
          hash: "sha256:e149ca99...11c0",
          checklist: [
            "Verify AES-256 GCM envelope encryption on S3 & EBS.",
            "Inspect AWS KMS annual key rotation schedule.",
            "Confirm TLS 1.3 enforcement on public reverse proxies.",
          ],
        },
      ],
      mappingSummary: {
        totalClauses: "93 Annex A Controls",
        categorizedThemes: "4 Core Domains (A.5 – A.8)",
        statementOfApplicability: "Automated Real-Time SoA Export",
      },
    },
    SOC2: {
      badge: "AICPA SOC 2 Type II Common Criteria Workspace",
      controls: [
        {
          id: "CC6.1",
          name: "Logical Access Controls & Perimeter Security",
          domain: "Logical and Physical Access Controls",
          risk: "RSK-009: Lateral Movement from Compromised Endpoint",
          cadence: "Continuous (Rolling 30d)",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#2e936f] border-[#2e936f]/30",
          owner: "R. Chen (Identity Lead)",
          evidence: "ev-okta-mfa-policy.json",
          hash: "sha256:c029df44...bb71",
          checklist: [
            "Enforce hardware-bound FIDO2 WebAuthn across production.",
            "Audit role-based access matrix against HRIS employee roster.",
            "Capture quarterly manager attestation for privileged access.",
          ],
        },
        {
          id: "CC7.2",
          name: "System Monitoring & Vulnerability SLAs",
          domain: "System Operations & Infrastructure",
          risk: "RSK-033: Unpatched Critical CVE in Ingress Controller",
          cadence: "Bi-Weekly Cadence (14d)",
          status: "Action Needed",
          statusColor: "bg-[#f15e1c]/10 text-[#f15e1c] border-[#f15e1c]/30",
          owner: "K. Thorne (SecOps Staff)",
          evidence: "ev-trivy-k8s-scan.json",
          hash: "sha256:a62bf348...1188c",
          checklist: [
            "Scan container registries for CVSS >= 7.0 findings.",
            "Verify critical vulnerability remediation within 14-day SLA.",
            "Maintain auditor-ready exception waiver documentation.",
          ],
        },
        {
          id: "CC8.1",
          name: "Change Management & Pull Request Reviews",
          domain: "Change Management Procedures",
          risk: "RSK-018: Unauthorized Code Deployment to Production",
          cadence: "Continuous Automated Verification",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#2e936f] border-[#2e936f]/30",
          owner: "M. Kowalski (DevOps)",
          evidence: "ev-github-branch-rules.json",
          hash: "sha256:f14a0918...831ef",
          checklist: [
            "Enforce minimum two peer reviews on main branch merges.",
            "Validate CI/CD secret scanning and SAST gate pass rules.",
            "Log deployment SHA hashes to immutable audit ledger.",
          ],
        },
      ],
      mappingSummary: {
        totalClauses: "CC1.0 – CC9.0 Trust Services Criteria",
        categorizedThemes: "Security, Availability & Confidentiality",
        statementOfApplicability: "Continuous 30/60/90-Day Observation Window",
      },
    },
    DPDP: {
      badge: "India DPDP Act 2023 Compliance Workspace",
      controls: [
        {
          id: "SEC-08",
          name: "Reasonable Security Safeguards (Section 8(5))",
          domain: "Data Fiduciary Operational Duties",
          risk: "RSK-071: Data Exposure During Pipeline Transformation",
          cadence: "Monthly Cadence (30d)",
          status: "Action Needed",
          statusColor: "bg-[#f15e1c]/10 text-[#f15e1c] border-[#f15e1c]/30",
          owner: "D. Chen (Data Governance)",
          evidence: "ev-dpdp-masking-audit.json",
          hash: "sha256:8f41e002...9011",
          checklist: [
            "Enforce anonymization & pseudonymous tokens on PII columns.",
            "Verify data residency parameters for sensitive personal data.",
            "Maintain timestamped access logs for data subject queries.",
          ],
        },
        {
          id: "SEC-06",
          name: "Itemized Consent Notice & Withdrawal (Section 6)",
          domain: "Notice & Consent Governance",
          risk: "RSK-014: Unverifiable Consent Withdrawal Trigger",
          cadence: "Quarterly Audit (90d)",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#2e936f] border-[#2e936f]/30",
          owner: "L. Gomez (Privacy Officer)",
          evidence: "ev-consent-ledger-2026.csv",
          hash: "sha256:5b91a772...004a",
          checklist: [
            "Validate multilingual itemized purpose notice delivery.",
            "Audit opt-out propagation to downstream Data Processors.",
            "Log consent revocation timestamp and erasure confirmations.",
          ],
        },
        {
          id: "SEC-09",
          name: "Data Processor Oversight & Executed DPAs (Section 8(2))",
          domain: "Third-Party Processor Boundaries",
          risk: "RSK-055: Sub-Processor Processing Without Valid DPA",
          cadence: "Continuous Monitoring",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#2e936f] border-[#2e936f]/30",
          owner: "A. Sharma (General Counsel)",
          evidence: "ev-dpa-vendor-contracts.pdf",
          hash: "sha256:99c1e403...bbee",
          checklist: [
            "Catalog all cloud & SaaS third parties handling user data.",
            "Execute and index Section 8 compliant Data Processing Agreements.",
            "Review sub-processor SOC 2 / ISO 27001 audit workpapers.",
          ],
        },
      ],
      mappingSummary: {
        totalClauses: "Sections 4–10 Fiduciary Provisions",
        categorizedThemes: "Consent, Safeguards & Processor Oversight",
        statementOfApplicability: "Audit-Ready Fiduciary Record of Processing",
      },
    },
  }[framework];

  const currentControl =
    frameworkData.controls.find((c) => c.id === selectedControlId) ||
    frameworkData.controls[0];

  return (
    <div className="w-full rounded-2xl sm:rounded-3xl border border-stone-200 bg-white shadow-xl overflow-hidden text-stone-800">
      {/* 1. App Shell Top Bar */}
      <div className="bg-stone-50 border-b border-stone-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-2">
            <span className="w-3 h-3 rounded-full bg-[#f15e1c]/40 border border-[#f15e1c]" />
            <span className="w-3 h-3 rounded-full bg-[#fab60a]/40 border border-[#fab60a]" />
            <span className="w-3 h-3 rounded-full bg-[#2e936f]/40 border border-[#2e936f]" />
          </div>
          <span className="font-mono text-xs font-bold text-stone-700 bg-white px-2.5 py-1 rounded-md border border-stone-200">
            {frameworkData.badge}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-stone-500">
          <span className="inline-block w-2 h-2 rounded-full bg-[#2e936f] animate-pulse" />
          <span>Continuous Governance Engine: Active</span>
        </div>
      </div>

      {/* 2. Interactive Navigation Tabs */}
      <div className="bg-stone-100/60 border-b border-stone-200 px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("board")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === "board"
              ? "bg-white text-[#f15e1c] shadow-xs border border-stone-200"
              : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Compliance Board (Cadence)</span>
        </button>

        <button
          onClick={() => setActiveTab("mapping")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === "mapping"
              ? "bg-white text-[#2e936f] shadow-xs border border-stone-200"
              : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Risk-to-Control Crosswalk</span>
        </button>

        <button
          onClick={() => setActiveTab("evidence")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === "evidence"
              ? "bg-white text-stone-900 shadow-xs border border-stone-200"
              : "text-stone-600 hover:text-stone-900"
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Evidence Reference Vault</span>
        </button>
      </div>

      {/* 3. Interactive Main Body */}
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Top Summary Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-stone-400">Framework Scope:</span>
            <span className="font-bold text-stone-900">{frameworkData.mappingSummary.totalClauses}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-stone-400">Coverage:</span>
            <span className="font-bold text-[#2e936f]">{frameworkData.mappingSummary.categorizedThemes}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-stone-400">Audit Status:</span>
            <span className="font-bold text-[#f15e1c]">{frameworkData.mappingSummary.statementOfApplicability}</span>
          </div>
        </div>

        {/* Two-Column Interactive Control Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Control Selector */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold block mb-1">
              Select Framework Control:
            </span>

            {frameworkData.controls.map((control) => (
              <div
                key={control.id}
                onClick={() => setSelectedControlId(control.id)}
                className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                  selectedControlId === control.id
                    ? "bg-[#f7d7b0]/20 border-[#f15e1c] shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                    {control.id}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${control.statusColor}`}
                  >
                    {control.status}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-stone-900 line-clamp-1">
                  {control.name}
                </h4>
                <p className="text-[11px] text-stone-500 font-mono mt-0.5">
                  {control.cadence} • {control.owner}
                </p>
              </div>
            ))}

            <div className="p-3 rounded-xl bg-stone-50 border border-dashed border-stone-300 text-center">
              <span className="text-[11px] font-mono text-stone-500">
                + Cross-mapped automatically across all 6 frameworks
              </span>
            </div>
          </div>

          {/* Right Column: Deep Inspection Panel */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
              <div>
                <span className="font-mono text-xs text-[#f15e1c] font-bold uppercase tracking-wider">
                  Active Control Inspection
                </span>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 mt-0.5">
                  {currentControl.id} — {currentControl.name}
                </h3>
              </div>
              <span
                className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full border ${currentControl.statusColor}`}
              >
                {currentControl.status}
              </span>
            </div>

            {/* Risk & Cadence Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <span className="text-stone-500 font-mono text-[10px] uppercase">
                  Connected Threat Scenario
                </span>
                <p className="font-semibold text-stone-800 line-clamp-1">
                  {currentControl.risk}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-1">
                <span className="text-stone-500 font-mono text-[10px] uppercase">
                  Review &amp; Test Cadence
                </span>
                <p className="font-semibold text-stone-800">
                  {currentControl.cadence}
                </p>
              </div>
            </div>

            {/* Control Execution Checklist */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold block">
                Operational Audit Checklist:
              </span>
              <div className="space-y-1.5">
                {currentControl.checklist.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg bg-stone-50/70 border border-stone-200/80 text-xs text-stone-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Evidence Verification Action */}
            <div className="p-3.5 rounded-xl bg-[#2e936f]/10 border border-[#2e936f]/30 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5 font-mono text-xs">
                <div className="flex items-center gap-1.5 text-stone-800 font-bold">
                  <Lock className="w-3.5 h-3.5 text-[#2e936f]" />
                  <span>Evidence File: {currentControl.evidence}</span>
                </div>
                <div className="text-[11px] text-stone-500">
                  Audit Hash: {currentControl.hash}
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunVerification}
                disabled={isSimulatingTest}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2e936f] hover:bg-[#25785a] text-white font-mono text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isSimulatingTest ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : testResult ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{testResult}</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Verify Hash</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. App Shell Bottom Bar */}
      <div className="bg-stone-50 border-t border-stone-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 font-mono">
        <span className="text-stone-500">
          Showing authentic interactive compliance workflow from OMNiGRC core platform.
        </span>
        <a
          href="#lead-form"
          className="text-[#f15e1c] font-bold hover:underline inline-flex items-center gap-1"
        >
          <span>Schedule Live Workspace Demo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
