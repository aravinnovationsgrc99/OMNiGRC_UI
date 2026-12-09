"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, AlertTriangle, CheckCircle2, Lock, ShieldPlus } from "lucide-react";
import type { Framework } from "@/lib/frameworks";
import { FrameworkFaqAccordion } from "@/components/frameworks/FrameworkFaqAccordion";
import { FrameworkSharedFooter } from "@/components/frameworks/views/FrameworkSharedFooter";

interface EphiStage {
  id: string;
  label: string;
  cfrCitation: string;
  layer: string;
  technicalControl: string;
  evidencePointer: string;
  riskNote: string;
}

const EPHI_FLOW_STAGES: EphiStage[] = [
  {
    id: "intake",
    label: "Covered Entity Intake",
    cfrCitation: "§164.308(a)(1) & §164.312(d)",
    layer: "Administrative + Authentication Layer",
    technicalControl: "Role-based minimum necessary access assignment + unique clinical user identity verification.",
    evidencePointer: "Sample: access-reviews/clinical-rbac-quarterly",
    riskNote: "Log periodic Risk Analysis re-evaluations whenever new intake channels open.",
  },
  {
    id: "vault",
    label: "Cloud ePHI Encryption Vault",
    cfrCitation: "§164.312(a)(2)(iv) & §164.312(b)",
    layer: "Technical Safeguard & Audit Layer",
    technicalControl: "AES-256 at-rest encryption, TLS 1.2+ transmission integrity, and tamper-evident audit trails.",
    evidencePointer: "Sample: kms-audit/ephi-bucket-encryption-check",
    riskNote: "OMNiGRC indexes governance pointers; clinical ePHI datasets never enter OMNiGRC workflows.",
  },
  {
    id: "ba",
    label: "Business Associate Subprocessor",
    cfrCitation: "§164.308(b)(1) & §164.314(a)",
    layer: "BAA Governance & Vendor Layer",
    technicalControl: "Track executed Business Associate Agreement status paired with annual BA security assessment.",
    evidencePointer: "Sample: vendor-register/executed-baa-index",
    riskNote: "Legal counsel executes every BAA contract; OMNiGRC tracks renewal dates & safeguard links.",
  },
];

export const HipaaGuideView: React.FC<{ fw: Framework }> = ({ fw }) => {
  const [selectedId, setSelectedId] = useState<string>("intake");
  const activeStage = EPHI_FLOW_STAGES.find((s) => s.id === selectedId) ?? EPHI_FLOW_STAGES[0];

  return (
    <div className="bg-white dark:bg-stone-950">
      {/* 1. CLINICAL DEFENSE HERO — White + Green #2e936f + Light Yellow #ffec69 */}
      <section
        aria-labelledby="fw-hero-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12 border-b border-[#2e936f]/35 dark:border-stone-800 bg-white dark:bg-stone-950"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ffec69] text-stone-900 font-mono text-[11px] font-extrabold uppercase tracking-wider">
              <ShieldPlus className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
              <span>{fw.region} • 45 CFR §164.308–314</span>
            </div>

            <h1
              id="fw-hero-heading"
              className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.12]"
            >
              {fw.name}:{" "}
              <span className="text-[#2e936f]">Three-Layer ePHI Safeguard Defense</span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-xl">
              {fw.desc}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {fw.citations.map((c) => (
                <span
                  key={c}
                  className="px-2.5 py-0.5 rounded-full bg-[#2e936f]/10 border border-[#2e936f]/45 text-[#006c4d] font-mono text-xs font-bold"
                >
                  {c}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#006c4d] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm"
              >
                <span>Walk Through HIPAA Risk Analysis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/frameworks"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-stone-900 bg-[#ffec69] hover:bg-[#fab60a] border border-[#fab60a] transition-colors text-xs sm:text-sm"
              >
                <span>Crosswalk With SOC 2 &amp; ISO</span>
              </Link>
            </div>
          </div>

          {/* Right: Three-Concentric-Layer ePHI Safeguards Vault SVG */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#2e936f]/35 dark:border-stone-800 bg-[#2e936f]/8 dark:bg-stone-900 p-4 sm:p-5">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-400 pb-3">
                <span>Defense-in-Depth Safeguard Architecture</span>
                <span className="px-2 py-0.5 rounded bg-[#ffec69] text-stone-900">No EHR Sync Needed</span>
              </div>
              <svg
                viewBox="0 0 490 245"
                role="img"
                aria-label="Three concentric defense layers around ePHI core showing §164.308 Administrative, §164.310 Physical, §164.312 Technical Safeguards, and side bridge §164.314 BAA Register"
                className="w-full h-auto"
              >
                <rect x="14" y="14" width="320" height="216" rx="28" fill="#ffffff" stroke="#2e936f" strokeWidth="2.25" />
                <text x="32" y="37" fill="#006c4d" fontSize="10.5" fontWeight="800" fontFamily="monospace">
                  LAYER 1 • §164.308 ADMINISTRATIVE
                </text>
                <text x="32" y="52" fill="#57534e" fontSize="10">
                  Risk analysis, workforce clearances &amp; incident plan
                </text>

                <rect x="34" y="64" width="280" height="148" rx="22" fill="#ffec69" fillOpacity="0.4" stroke="#2e936f" strokeWidth="1.75" />
                <text x="50" y="84" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">
                  LAYER 2 • §164.310 PHYSICAL FACILITY
                </text>

                <rect x="56" y="98" width="236" height="96" rx="16" fill="#ffffff" stroke="#006c4d" strokeWidth="2" />
                <text x="72" y="118" fill="#006c4d" fontSize="10" fontWeight="800" fontFamily="monospace">
                  LAYER 3 • §164.312 TECHNICAL
                </text>

                <rect x="108" y="132" width="132" height="44" rx="10" fill="#006c4d" />
                <text x="174" y="152" textAnchor="middle" fill="#ffec69" fontSize="10" fontWeight="800" fontFamily="monospace">
                  PROTECTED CORE
                </text>
                <text x="174" y="167" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="800">
                  ePHI Boundary
                </text>

                <line x1="334" y1="122" x2="366" y2="122" stroke="#006c4d" strokeWidth="2.5" strokeDasharray="4 3" />

                <rect x="366" y="48" width="112" height="148" rx="14" fill="#ffec69" stroke="#2e936f" strokeWidth="2" />
                <text x="378" y="76" fill="#1c1917" fontSize="10" fontWeight="800" fontFamily="monospace">
                  §164.314
                </text>
                <text x="378" y="96" fill="#006c4d" fontSize="12" fontWeight="900">
                  BAA
                </text>
                <text x="378" y="112" fill="#006c4d" fontSize="12" fontWeight="900">
                  Register
                </text>
                <text x="378" y="138" fill="#44403c" fontSize="10">Vendor contract</text>
                <text x="378" y="152" fill="#44403c" fontSize="10">assurances &amp;</text>
                <text x="378" y="166" fill="#44403c" fontSize="10">expiry audits</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE EPHI DATA-FLOW & BAA EXPLORER */}
      <section
        aria-labelledby="hipaa-explorer-heading"
        className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-[#2e936f]/30 dark:border-stone-800 bg-[#2e936f]/8 dark:bg-stone-900/40"
      >
        <div className="space-y-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                Interactive Security Rule Simulation (Illustrative Touchpoints)
              </span>
              <h2
                id="hipaa-explorer-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Inspect CFR Safeguard Evidence Across ePHI Touchpoints
              </h2>
            </div>

            <div role="tablist" aria-label="ePHI stage selector" className="flex flex-wrap gap-2">
              {EPHI_FLOW_STAGES.map((stage) => {
                const selected = stage.id === selectedId;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setSelectedId(stage.id)}
                    className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#006c4d] text-white"
                        : "bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 border border-[#2e936f]/45 hover:border-[#006c4d]"
                    }`}
                  >
                    {stage.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-stone-950 border border-[#2e936f]/45 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded bg-[#ffec69] text-stone-900 font-mono text-[11px] font-extrabold">
                  {activeStage.cfrCitation}
                </span>
                <span className="font-mono text-xs font-bold text-[#006c4d]">
                  {activeStage.layer}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-stone-900 dark:text-white">
                {activeStage.label}
              </h3>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {activeStage.technicalControl}
              </p>
              <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2 font-mono text-xs text-stone-600 dark:text-stone-400">
                <Lock className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
                <span>{activeStage.evidencePointer}</span>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#ffec69]/55 dark:bg-stone-900 border border-[#fab60a] flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-stone-900">
                  OCR Readiness &amp; Scope Guardrail
                </span>
                <p className="text-sm font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                  {activeStage.riskNote}
                </p>
              </div>
              <p className="text-xs text-stone-800 dark:text-stone-300 border-t border-[#fab60a] pt-3">
                Notice: The U.S. Department of Health and Human Services (HHS) does not endorse or issue official &ldquo;HIPAA certifications.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DISTINCT ENTITY SPLIT + LIGHT-YELLOW TRIMMED CLINICAL BAR & SAFEGUARD PROGRESSION */}
      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-stone-200 pb-8">
          <div className="lg:col-span-6 space-y-3">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              Covered Entities &amp; Business Associates
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              Security Rule Scope in {fw.name}
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {fw.whatItIs}
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#ffec69]/25 dark:bg-stone-900 border-l-4 border-[#2e936f] p-5 space-y-2.5 rounded-r-xl">
            <span className="font-mono text-[11px] font-bold uppercase text-stone-900 block">
              Who Must Maintain §164.308–314 Controls
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
              {fw.applicability.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full-Width Compact Implementation Strip */}
        <div className="space-y-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
            Clinical Safeguard Implementation Sequence
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {fw.implementationPath.map((step) => (
              <div key={step.step} className="border-t-2 border-[#2e936f] pt-3.5 space-y-1.5">
                <span className="inline-block px-2 py-0.5 rounded bg-[#ffec69] text-stone-900 font-mono text-[10px] font-extrabold">
                  PHASE {step.step}
                </span>
                <h3 className="text-sm font-extrabold text-stone-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* OCR Risks vs Safeguards Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-stone-200">
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase text-[#b8451a] block">
              OCR Investigation Risks
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300">
              {fw.commonMistakes.map((m) => (
                <li key={m} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] font-bold uppercase text-[#006c4d] block">
              OMNiGRC Clinical Safeguard Tracking
            </span>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-800 dark:text-stone-200">
              {fw.omniSupportPoints.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FrameworkFaqAccordion frameworkName={fw.name} faqs={fw.faqs} tone="hipaa" />

      <FrameworkSharedFooter
        fw={fw}
        ctaAccentBg="bg-[#006c4d] hover:opacity-90"
        eyebrowColor="text-[#006c4d] dark:text-[#ffec69]"
        extraTruthNote="HHS does not certify private HIPAA compliance software. OMNiGRC organizes §164.308–314 risk analysis and BAA workflows without replacing legal counsel or native EHR systems."
        lpHref="/lp/hipaa"
        lpLabel="Interactive HIPAA LP"
      />
    </div>
  );
};
