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
      setTestResult("Sample Check Logged");
    }, 500);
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
          statusColor: "bg-[#f15e1c]/10 text-[#b83d00] border-[#f15e1c]/30",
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
          statusColor: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/30",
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
          statusColor: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/30",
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
          cadence: "Rolling 30-Day Review",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/30",
          owner: "R. Chen (Identity Lead)",
          evidence: "ev-okta-mfa-policy.json",
          hash: "REF-SOC2-61 (Sample)",
          checklist: [
            "Review MFA enforcement across production systems.",
            "Audit role-based access matrix against employee roster.",
            "Record quarterly manager sign-off for privileged access.",
          ],
        },
        {
          id: "CC7.2",
          name: "System Monitoring & Vulnerability Checks",
          domain: "System Operations & Infrastructure",
          risk: "RSK-033: Unpatched Critical CVE in Ingress Controller",
          cadence: "Bi-Weekly Review (14d)",
          status: "Action Needed",
          statusColor: "bg-[#f15e1c]/10 text-[#b83d00] border-[#f15e1c]/30",
          owner: "K. Thorne (SecOps Staff)",
          evidence: "ev-trivy-k8s-scan.json",
          hash: "REF-SOC2-72 (Sample)",
          checklist: [
            "Track container scan findings with CVSS >= 7.0.",
            "Log critical remediation within target 14-day window.",
            "Maintain exception waiver records for CPA review.",
          ],
        },
        {
          id: "CC8.1",
          name: "Change Management & Pull Request Reviews",
          domain: "Change Management Procedures",
          risk: "RSK-018: Unauthorized Code Deployment to Production",
          cadence: "Scheduled Review Cadence",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/30",
          owner: "M. Kowalski (DevOps)",
          evidence: "ev-github-branch-rules.json",
          hash: "REF-SOC2-81 (Sample)",
          checklist: [
            "Review branch protection and peer approval policies.",
            "Document CI/CD security gate check records.",
            "Keep deployment review links and approvals indexed.",
          ],
        },
      ],
      mappingSummary: {
        totalClauses: "Common Criteria (CC1.0 – CC9.0)",
        categorizedThemes: "Security Baseline + Additional TSC Scope",
        statementOfApplicability: "30/60/90-Day Testing Cadence",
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
          statusColor: "bg-[#f15e1c]/10 text-[#b83d00] border-[#f15e1c]/30",
          owner: "D. Chen (Data Governance)",
          evidence: "ev-dpdp-masking-audit.json",
          hash: "REF-DPDP-08 (Sample)",
          checklist: [
            "Review masking and pseudonymization on PII tables.",
            "Verify encryption checks for stored personal data.",
            "Track owner sign-offs for access and backup reviews.",
          ],
        },
        {
          id: "SEC-06",
          name: "Privacy Notice & Purpose Records (Section 6)",
          domain: "Notice & Consent Documentation",
          risk: "RSK-014: Unrecorded Privacy Notice Revisions",
          cadence: "Quarterly Review (90d)",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/30",
          owner: "L. Gomez (Privacy Officer)",
          evidence: "ev-notice-register-2026.csv",
          hash: "REF-DPDP-06 (Sample)",
          checklist: [
            "Maintain versioned purpose notices across product flows.",
            "Assign internal grievance and policy review owners.",
            "Log policy approvals and external notice references.",
          ],
        },
        {
          id: "SEC-09",
          name: "Data Processor Oversight & Executed DPAs (Section 8(2))",
          domain: "Third-Party Processor Boundaries",
          risk: "RSK-055: Sub-Processor Processing Without Valid DPA",
          cadence: "Periodic Vendor Review",
          status: "Verified Active",
          statusColor: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/30",
          owner: "A. Sharma (General Counsel)",
          evidence: "ev-dpa-vendor-contracts.pdf",
          hash: "REF-DPDP-09 (Sample)",
          checklist: [
            "Catalog cloud & SaaS third parties handling user data.",
            "Track executed Data Processing Agreements (DPAs).",
            "Review sub-processor SOC 2 / ISO 27001 reports.",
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

        <div className="flex items-center gap-2 text-xs font-mono text-stone-700">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/60 text-[#b83d00] font-bold uppercase tracking-wider text-[11px]">
            Sample Data
          </span>
          <span className="hidden sm:inline text-stone-600">Illustrative Workflow Preview</span>
        </div>
      </div>

      {/* 2. Interactive Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Workflow preview views"
        className="bg-stone-100/60 border-b border-stone-200 px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto scrollbar-none"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "board"}
          onClick={() => setActiveTab("board")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ce4700] ${
            activeTab === "board"
              ? "bg-white text-[#b83d00] shadow-xs border border-stone-200"
              : "text-stone-700 hover:text-stone-900"
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Compliance Board (Cadence)</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "mapping"}
          onClick={() => setActiveTab("mapping")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] ${
            activeTab === "mapping"
              ? "bg-white text-[#006c4d] shadow-xs border border-stone-200"
              : "text-stone-700 hover:text-stone-900"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Risk-to-Control Crosswalk</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "evidence"}
          onClick={() => setActiveTab("evidence")}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-700 ${
            activeTab === "evidence"
              ? "bg-white text-stone-900 shadow-xs border border-stone-200"
              : "text-stone-700 hover:text-stone-900"
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Evidence Reference Index</span>
        </button>
      </div>

      {/* 3. Interactive Main Body */}
      <div role="tabpanel" className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Top Summary Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-stone-600">Framework Scope:</span>
            <span className="font-bold text-stone-900">{frameworkData.mappingSummary.totalClauses}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-stone-600">Coverage:</span>
            <span className="font-bold text-[#006c4d]">{frameworkData.mappingSummary.categorizedThemes}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-stone-600">Focus View:</span>
            <span className="font-bold text-[#b83d00]">
              {activeTab === "board"
                ? frameworkData.mappingSummary.statementOfApplicability
                : activeTab === "mapping"
                ? "Domain & Risk Crosswalk"
                : "Reference Links & Metadata"}
            </span>
          </div>
        </div>

        {/* Two-Column Interactive Control Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Control Selector */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold block mb-1">
              Select Sample Control:
            </span>

            {frameworkData.controls.map((control) => (
              <button
                type="button"
                key={control.id}
                aria-pressed={selectedControlId === control.id}
                onClick={() => {
                  setSelectedControlId(control.id);
                  setTestResult(null);
                }}
                className={`w-full p-3.5 rounded-xl border text-left cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ce4700] ${
                  selectedControlId === control.id
                    ? "bg-[#f7d7b0]/20 border-[#ce4700] shadow-xs"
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
                <h3 className="text-xs sm:text-sm font-bold text-stone-900 line-clamp-1">
                  {control.name}
                </h3>
                <p className="text-[11px] text-stone-600 font-mono mt-0.5">
                  {control.cadence} • {control.owner}
                </p>
              </button>
            ))}

            <div className="p-3 rounded-xl bg-stone-50 border border-dashed border-stone-300 text-center">
              <span className="text-[11px] font-mono text-stone-600">
                + Cross-mapped across all 6 documented frameworks
              </span>
            </div>
          </div>

          {/* Right Column: Deep Inspection Panel */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-4 sm:p-6 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-100">
              <div>
                <span className="font-mono text-xs text-[#b83d00] font-bold uppercase tracking-wider">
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

            {/* Risk & Cadence Metadata (Tab-aware highlight) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div
                className={`p-3 rounded-xl border space-y-1 transition-colors ${
                  activeTab === "mapping"
                    ? "bg-[#2e936f]/10 border-[#2e936f]/40"
                    : "bg-stone-50 border-stone-200"
                }`}
              >
                <span className="text-stone-600 font-mono text-[10px] uppercase">
                  {activeTab === "mapping" ? "Mapped Domain & Risk (Sample)" : "Connected Risk Scenario (Sample)"}
                </span>
                <p className="font-semibold text-stone-800 line-clamp-1">
                  {activeTab === "mapping" ? `${currentControl.domain} • ${currentControl.risk}` : currentControl.risk}
                </p>
              </div>
              <div
                className={`p-3 rounded-xl border space-y-1 transition-colors ${
                  activeTab === "board"
                    ? "bg-[#f7d7b0]/20 border-[#f7d7b0]"
                    : "bg-stone-50 border-stone-200"
                }`}
              >
                <span className="text-stone-600 font-mono text-[10px] uppercase">
                  Review Cadence &amp; Sample Owner
                </span>
                <p className="font-semibold text-stone-800">
                  {currentControl.cadence} • {currentControl.owner}
                </p>
              </div>
            </div>

            {/* Control Execution Checklist */}
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold block">
                {activeTab === "evidence"
                  ? "Sample Evidence Verification Steps:"
                  : activeTab === "mapping"
                  ? "Sample Mapped Safeguard Tasks:"
                  : "Sample Compliance Board Checklist:"}
              </span>
              <div className="space-y-1.5">
                {currentControl.checklist.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-2 rounded-lg bg-stone-50/70 border border-stone-200/80 text-xs text-stone-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Evidence Verification Action */}
            <div
              className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 transition-colors ${
                activeTab === "evidence"
                  ? "bg-[#2e936f]/15 border-[#006c4d]/50"
                  : "bg-[#2e936f]/10 border-[#2e936f]/30"
              }`}
            >
              <div className="space-y-0.5 font-mono text-xs">
                <div className="flex items-center gap-1.5 text-stone-800 font-bold">
                  <Lock className="w-3.5 h-3.5 text-[#006c4d]" />
                  <span>Sample Reference: {currentControl.evidence}</span>
                </div>
                <div className="text-[11px] text-stone-600">
                  Sample Record: {currentControl.hash}
                </div>
              </div>

              <button
                type="button"
                onClick={handleRunVerification}
                disabled={isSimulatingTest}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#006c4d] hover:bg-[#00553c] text-white font-mono text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] focus-visible:ring-offset-1"
              >
                {isSimulatingTest ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : testResult ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{testResult}</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Preview Check</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. App Shell Bottom Bar */}
      <div className="bg-stone-50 border-t border-stone-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 font-mono">
        <span className="text-stone-600">
          Interactive sample workflow illustrating OMNiGRC compliance structure.
        </span>
        <a
          href="#lead-form"
          className="text-[#b83d00] font-bold hover:underline inline-flex items-center gap-1"
        >
          <span>Schedule Live Workspace Demo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
