"use client";

import React from "react";
import {
  FileSpreadsheet,
  AlertOctagon,
  Clock,
  Layers,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Cpu,
} from "lucide-react";
import { FrameworkType } from "./CampaignWorkflowVisual";

interface CampaignChallengesProps {
  framework: FrameworkType;
}

export const CampaignChallenges: React.FC<CampaignChallengesProps> = ({ framework }) => {
  const content = {
    ISO27001: {
      headline: "Why ISO 27001 Fails on Spreadsheets",
      subline:
        "Information Security Management Systems require continuous governance. Spreadsheets turn Annex A into an annual panic.",
      painPoints: [
        {
          title: "Versioned Spreadsheet Chaos",
          desc: "Risk registers, asset inventories, and Statement of Applicability (SoA) live in disconnected Excel files that drift the day after they are saved.",
        },
        {
          title: "48-Hour Pre-Audit Evidence Scramble",
          desc: "Chasing engineers and IT leads across Slack threads for screenshots two days before the Stage 2 auditor arrives.",
        },
        {
          title: "Unmaintained 93-Control SoA",
          desc: "Justifications for Annex A exclusions are forgotten, leading to auditor non-conformities and delayed certification.",
        },
        {
          title: "Static One-Time Risk Assessments",
          desc: "Annual tick-box risk exercises fail to capture evolving cloud infrastructure and third-party supplier threats.",
        },
      ],
      omniSolutions: [
        {
          title: "Living Connected Risk Register",
          desc: "5x5 risk scoring directly connected to organizational assets and mapped Annex A safeguards with clear ownership.",
        },
        {
          title: "Automated Evidence Cadence Engine",
          desc: "Rolling 30/60/90-day review cycles ping control owners before deadlines, maintaining a continuous audit trail.",
        },
        {
          title: "Real-Time Statement of Applicability",
          desc: "Every Annex A inclusion and exclusion is linked to verified operational controls with one-click auditor export.",
        },
        {
          title: "Crosswalk to SOC 2, HIPAA & DPDP",
          desc: "Map an operational control once; satisfy ISO 27001 while simultaneously covering overlapping SOC 2 and privacy criteria.",
        },
      ],
    },
    SOC2: {
      headline: "Why SOC 2 Type II Audits Cause Severe Operational Friction",
      subline:
        "A Type II observation window requires continuous proof across 6 to 12 months. Point-in-time snapshots fail audits.",
      painPoints: [
        {
          title: "Observation Period Evidence Gaps",
          desc: "Missing even one quarterly user access review or monthly backup drill invalidates a 6-month SOC 2 Type II testing period.",
        },
        {
          title: "Manual Screenshot Sprawl",
          desc: "Hundreds of unindexed PNGs saved in shared Google Drive folders without cryptographic timestamps or verifiable provenance.",
        },
        {
          title: "Unenforced SLA Tracking on CVEs",
          desc: "Auditors flag critical vulnerabilities that lingered past the 14-day or 30-day remediation SLAs without an approved exception.",
        },
        {
          title: "Over-Promised 'Auto-Pilot' Illusions",
          desc: "Generic tools promising 100% automated audits leave teams stranded when external CPA auditors demand human-verified workpapers.",
        },
      ],
      omniSolutions: [
        {
          title: "Rolling 30/60/90-Day Cadence Board",
          desc: "Track access reviews, vulnerability scans, and recovery drills with automated reminders and supervisor sign-offs.",
        },
        {
          title: "Reference-Index Evidence Model",
          desc: "Store immutable SHA-256 hashes and reference pointers to your cloud systems without cloning raw customer data.",
        },
        {
          title: "Vulnerability SLA Governance",
          desc: "Import scanner findings, track remediation timelines, and document justified exception waivers for external CPAs.",
        },
        {
          title: "Direct CPA Auditor Workpapers",
          desc: "Provide auditors with a scoped, read-only evidence index mapped directly to AICPA Common Criteria CC1.0 through CC9.0.",
        },
      ],
    },
    DPDP: {
      headline: "Why DPDP Act 2023 Compliance Stalls on Legacy Tools",
      subline:
        "India's DPDP Act demands active Data Fiduciary accountability, vendor oversight, and strict Section 8 security safeguards.",
      painPoints: [
        {
          title: "Unverifiable Consent Records",
          desc: "Consent notices and purpose items buried in app code without timestamped withdrawal logs or notice version histories.",
        },
        {
          title: "Unmapped Data Processor Supply Chain",
          desc: "Sub-processors and cloud APIs processing personal data without executed Data Processing Agreements (DPAs).",
        },
        {
          title: "Section 8 Security Safeguard Gaps",
          desc: "Lack of verifiable access controls, encryption reviews, and backup drills required to prevent penalties under Section 8(5).",
        },
        {
          title: "No Structured Breach Response Readiness",
          desc: "Inability to detect, assess, and notify authorities and affected Data Principals within regulatory reporting timelines.",
        },
      ],
      omniSolutions: [
        {
          title: "Centralized Purpose & Notice Registry",
          desc: "Document itemized purpose notices, consent withdrawal mechanisms, and data subject request lifecycles.",
        },
        {
          title: "Comprehensive Data Processor Oversight",
          desc: "Maintain a live vendor register with executed DPAs, technical security attestations, and compliance review cadences.",
        },
        {
          title: "Section 8 Safeguards Crosswalk",
          desc: "Map existing ISO 27001 or SOC 2 technical safeguards directly to DPDP security obligations without starting from scratch.",
        },
        {
          title: "Incident Governance & Audit Readiness",
          desc: "Structured breach assessment escalation protocols and defensible audit workpapers ready for regulatory inspection.",
        },
      ],
    },
  }[framework];

  return (
    <section className="py-14 sm:py-20 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#f15e1c] block mb-2">
            The Operational Reality
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
            {content.headline}
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-3 leading-relaxed">
            {content.subline}
          </p>
        </div>

        {/* Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Left Card: The Fragmented Way */}
          <div className="rounded-3xl border border-red-200 bg-red-50/40 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-red-200/60">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600 shrink-0">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-red-600 block">
                  High Friction &amp; Risk
                </span>
                <h3 className="text-base sm:text-lg font-bold text-stone-900">
                  The Fragmented Spreadsheet Approach
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {content.painPoints.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs font-mono text-red-700 font-medium">
              Result: Audit delays, high consultant dependency, and compliance drift.
            </div>
          </div>

          {/* Right Card: The OMNiGRC Way */}
          <div className="rounded-3xl border border-[#2e936f]/40 bg-[#2e936f]/5 p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex items-center gap-3 pb-4 border-b border-[#2e936f]/20">
              <div className="w-10 h-10 rounded-xl bg-[#2e936f]/15 flex items-center justify-center text-[#2e936f] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase font-bold text-[#2e936f] block">
                  Continuous &amp; Defensible
                </span>
                <h3 className="text-base sm:text-lg font-bold text-stone-900">
                  The OMNiGRC Operating Layer
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {content.omniSolutions.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs font-mono text-[#2e936f] font-medium flex items-center gap-1.5">
              <span>Result: Continuous audit readiness, verified ownership, zero data cloning.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
