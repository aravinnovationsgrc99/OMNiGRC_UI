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
  containerClassName?: string;
}

export const CampaignChallenges: React.FC<CampaignChallengesProps> = ({
  framework,
  containerClassName = "max-w-6xl",
}) => {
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
      headline: "Why SOC 2 Type II Audits Cause Operational Friction",
      subline:
        "A Type II audit reviews 6 to 12 months of continuous proof. Point-in-time snapshots leave gaps.",
      painPoints: [
        {
          title: "Observation Period Evidence Gaps",
          desc: "Missing one quarterly access review or backup check puts a 6-month Type II window at risk.",
        },
        {
          title: "Manual Screenshot Sprawl",
          desc: "Screenshots scattered across shared drives without clear owners, timestamps, or audit context.",
        },
        {
          title: "Missed Vulnerability Deadlines",
          desc: "Auditors flag critical vulnerabilities left open past 14- or 30-day targets without documented exceptions.",
        },
        {
          title: "Over-Promised 'Auto-Pilot' Tools",
          desc: "Generic automation claims fall short when CPA auditors ask for human-verified workpapers.",
        },
      ],
      omniSolutions: [
        {
          title: "Rolling 30/60/90-Day Cadence Board",
          desc: "Track access reviews, vulnerability checks, and recovery drills with owner assignments and sign-offs.",
        },
        {
          title: "Structured Evidence Index",
          desc: "Keep external document links, review timestamps, and approval records organized for audit review.",
        },
        {
          title: "Vulnerability Exception Tracking",
          desc: "Track remediation deadlines and document justified exception waivers for external CPAs.",
        },
        {
          title: "CPA Auditor Workpapers",
          desc: "Share a structured evidence index mapped directly to AICPA Common Criteria CC1–CC9.",
        },
      ],
    },
    DPDP: {
      headline: "Why DPDP Act 2023 Readiness Stalls on Spreadsheets",
      subline:
        "The DPDP Act requires structured privacy documentation, processor oversight, and Section 8(5) safeguards.",
      painPoints: [
        {
          title: "Scattered Notice Records",
          desc: "Privacy notices and purpose records buried across docs and code without clear version history.",
        },
        {
          title: "Unmapped Data Processors",
          desc: "Third-party vendors and sub-processors handling personal data without tracked DPAs.",
        },
        {
          title: "Section 8(5) Safeguard Gaps",
          desc: "Disjointed access reviews, encryption checks, and backup records under Section 8(5).",
        },
        {
          title: "Unclear Incident Escalation",
          desc: "Gaps in tracking internal breach response tasks, ownership, and escalation records.",
        },
      ],
      omniSolutions: [
        {
          title: "Notice Documentation Hub",
          desc: "Organize versioned privacy notices, purpose records, and internal review history in one workspace.",
        },
        {
          title: "Data Processor Register",
          desc: "Maintain a central vendor register with DPA status and periodic security review dates.",
        },
        {
          title: "Section 8 Safeguards Crosswalk",
          desc: "Map existing ISO 27001 or SOC 2 controls directly to DPDP security obligations with human review.",
        },
        {
          title: "Incident Escalation & Evidence Logs",
          desc: "Organize internal breach response tasks and structured evidence records for review.",
        },
      ],
    },
  }[framework];

  return (
    <section className="py-10 sm:py-14 bg-stone-50 border-t border-stone-200">
      <div className={`${containerClassName} mx-auto px-4 sm:px-6 lg:px-8`}>
        {/* Compact Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-10">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b83d00] block mb-1.5">
            Before &amp; After
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            {content.headline}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-stone-600 mt-2 leading-relaxed">
            {content.subline}
          </p>
        </div>

        {/* Desktop Column Labels */}
        <div className="hidden md:grid md:grid-cols-2 gap-4 px-2 pb-3 text-xs font-mono font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2 text-red-700">
            <FileSpreadsheet className="w-4 h-4 shrink-0" />
            <span>Before • Manual Spreadsheets &amp; Folders</span>
          </div>
          <div className="flex items-center gap-2 text-[#006c4d]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>After • OMNiGRC Structured Workspace</span>
          </div>
        </div>

        {/* Paired Before-vs-After Rows */}
        <div className="space-y-3">
          {content.painPoints.map((pain, idx) => {
            const solution = content.omniSolutions[idx];
            return (
              <div
                key={pain.title}
                className="grid grid-cols-1 md:grid-cols-2 rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-2xs"
              >
                {/* Before Cell */}
                <div className="p-4 sm:p-5 bg-red-50/35 border-b md:border-b-0 md:border-r border-stone-200 flex items-start gap-3">
                  <XCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="md:hidden text-[10px] font-mono font-bold uppercase tracking-wider text-red-700 block mb-0.5">
                      Before (Manual)
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-stone-900">
                      {pain.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      {pain.desc}
                    </p>
                  </div>
                </div>

                {/* After Cell */}
                <div className="p-4 sm:p-5 bg-[#2e936f]/[0.04] flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="md:hidden text-[10px] font-mono font-bold uppercase tracking-wider text-[#006c4d] block mb-0.5">
                      After (OMNiGRC)
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-stone-900">
                      {solution.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      {solution.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
