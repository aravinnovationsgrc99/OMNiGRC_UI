import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Users2,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Layers,
  FileCheck2,
  Info,
  ClipboardList,
  Database,
  ShieldAlert,
  CalendarCheck,
  Send,
  UserCheck,
  MonitorPlay,
} from "lucide-react";
import { DpdpLandingHeader } from "@/components/lp/DpdpLandingHeader";
import { DpdpLeadForm } from "@/components/lp/DpdpLeadForm";
import { DpdpProductVisuals } from "@/components/lp/DpdpProductVisuals";
import { DpdpFaq } from "@/components/lp/DpdpFaq";
import { CampaignChallenges } from "@/components/lp/CampaignChallenges";
import { CampaignWorkflowVisual } from "@/components/lp/CampaignWorkflowVisual";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";

export const metadata: Metadata = {
  title: "DPDP Compliance Software: Consent, Vendors & Breach Readiness",
  description:
    "Organise your Digital Personal Data Protection (DPDP) Act 2023 compliance operations. Track privacy documentation, govern vendor sub-processors, and maintain incident readiness with OMNiGRC.",
  alternates: {
    canonical: "https://www.omnigrc.co/lp/dpdp-compliance",
  },
  openGraph: {
    title: "DPDP Compliance Software: Consent, Vendors & Breach Readiness | OMNiGRC",
    description:
      "Unified operational workspace for Data Fiduciaries and Processors to organize personal data assets, vendor registers, Section 8(5) safeguards, and compliance evidence.",
    url: "https://www.omnigrc.co/lp/dpdp-compliance",
    siteName: "OMNiGRC",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const OUTCOME_CARDS = [
  {
    icon: FileText,
    accentBg: "bg-teal-50 dark:bg-teal-950/50",
    accentText: "text-[#006c4d] dark:text-teal-300",
    title: "Centralize Notice Records",
    desc: "Keep versioned privacy notices, purpose records, and review approvals outside spreadsheets.",
  },
  {
    icon: Users2,
    accentBg: "bg-[#FAB60A]/20 dark:bg-amber/15",
    accentText: "text-[#b83d00] dark:text-amber",
    title: "Track Vendor DPAs Together",
    desc: "Maintain one register for Data Processors, executed agreements, and scheduled reviews.",
  },
  {
    icon: Layers,
    accentBg: "bg-orange-50 dark:bg-orange-500/15",
    accentText: "text-[#b83d00] dark:text-orange-300",
    title: "Reuse Existing Safeguards",
    desc: "Map ISO 27001 and SOC 2 security controls once to DPDP Section 8(5) obligations.",
  },
];

const DEMO_AGENDA_ITEMS = [
  {
    step: "01",
    icon: Database,
    title: "Data & Asset Inventory",
    desc: "Catalog personal data stores, cloud systems, and PII flows in one register.",
  },
  {
    step: "02",
    icon: FileText,
    title: "Notice & Policy Governance",
    desc: "Maintain versioned privacy notices, purpose documentation, and annual review records.",
  },
  {
    step: "03",
    icon: Users2,
    title: "Vendor & Processor Register",
    desc: "Track third-party processors, DPA status, and periodic security questionnaires.",
  },
  {
    step: "04",
    icon: Layers,
    title: "Section 8(5) Crosswalk",
    desc: "Align safeguards across DPDP, ISO 27001, and SOC 2 with human sign-off.",
  },
  {
    step: "05",
    icon: CalendarCheck,
    title: "Review & Control Cadences",
    desc: "Assign recurring safeguard checks and risk updates across privacy and security leads.",
  },
  {
    step: "06",
    icon: ShieldAlert,
    title: "Breach Escalation & Evidence",
    desc: "Organize incident response tasks, remediation records, and structured review logs.",
  },
];

const STATUTORY_ROWS = [
  {
    section: "Section 5 & 6",
    focus: "Consent & Notice",
    scope: "Keep privacy notice versions, itemized purpose documentation, and grievance records organized.",
  },
  {
    section: "Section 8(1) & 8(2)",
    focus: "Processor Oversight",
    scope: "Track third-party Data Processors, executed DPAs, and periodic security reviews.",
  },
  {
    section: "Section 8(5)",
    focus: "Security Safeguards",
    scope: "Map access reviews, encryption checks, and vulnerability tracking directly to Section 8(5).",
  },
  {
    section: "Section 8(6)",
    focus: "Breach Readiness",
    scope: "Organize breach response playbooks, corrective tasks, and reviewable evidence links.",
  },
];

const NEXT_STEPS = [
  {
    step: "01",
    icon: Send,
    title: "Submit your request",
    desc: "Enter your work email, phone number, and company name above.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Team arranges your walkthrough",
    desc: "Our team reviews your enquiry and contacts you to schedule a session.",
  },
  {
    step: "03",
    icon: MonitorPlay,
    title: "Discuss scope & next steps",
    desc: "Explore DPDP workflows in a 20-minute walkthrough and align on next steps.",
  },
];

export default function DpdpLandingPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#0d1b36] dark:text-slate-100 flex flex-col justify-between selection:bg-[#F15E1C]/20 selection:text-navy-900 dark:selection:bg-teal/30 dark:selection:text-white antialiased">
      {/* 1. Top Bar */}
      <DpdpLandingHeader />

      <main className="flex-1 w-full overflow-x-clip">
        {/* Statutory Boundary Notice Bar */}
        <div className="w-full bg-teal-50/90 dark:bg-teal-950/50 border-b border-teal-200/80 dark:border-teal-800/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center text-xs text-slate-800 dark:text-slate-200">
            <Info className="w-3.5 h-3.5 text-[#006c4d] dark:text-teal-400 shrink-0" aria-hidden="true" />
            <span>
              <strong>DPDP Readiness Software:</strong> OMNiGRC organizes operational compliance workflows and records; it does not provide legal advice or statutory certification.
            </span>
          </div>
        </div>

        {/* 2. Hero with Product Visual & Prominent Form */}
        <section className="relative w-full px-4 sm:px-6 lg:px-8 pt-7 sm:pt-10 pb-10 sm:pb-14">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Headline, Supporting Copy & Clean Product Workspace Visual */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 text-xs font-semibold text-[#006c4d] dark:text-teal-300 shadow-2xs">
                  <ShieldCheck className="w-4 h-4 text-[#006c4d] dark:text-teal-400" aria-hidden="true" />
                  <span>India DPDP Act 2023 Readiness Workspace</span>
                </div>

                {/* Exact Headline Preserved */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[2.65rem] font-black text-navy-900 dark:text-white tracking-tight leading-[1.15]">
                  DPDP Compliance Software. Track Consent, Vendors and Breaches in One Place
                </h1>

                <p className="text-sm sm:text-base md:text-lg text-slate-800 dark:text-slate-200 font-medium leading-relaxed max-w-2xl">
                  Manage DPDP readiness without spreadsheet chaos. Keep personal data inventories, privacy notices, vendor DPAs, and Section 8(5) safeguards in one structured workspace.
                </p>

                {/* Inline Key Pillars Strip */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] dark:text-teal shrink-0" aria-hidden="true" />
                    <span>Asset &amp; Processor Inventory</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] dark:text-teal shrink-0" aria-hidden="true" />
                    <span>Cross-Mapped with ISO 27001 &amp; SOC 2</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] dark:text-teal shrink-0" aria-hidden="true" />
                    <span>Structured Audit Records</span>
                  </div>
                </div>

                {/* Mobile Jump CTA above Form */}
                <div className="block lg:hidden pt-1">
                  <a
                    href="#lead-form"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#ce4700] hover:bg-[#b83d00] text-white font-bold text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ce4700] focus:ring-offset-2 transition-all"
                  >
                    <span>Book a 20-Min Demo</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Clean Product Workspace Flow Card (Illustrative Structure beside Form) */}
                <div className="rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-white/95 dark:bg-[#16233F]/95 backdrop-blur-sm p-4 sm:p-5 space-y-3.5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-navy-700/80">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/omnigrc-icon.svg"
                        alt="OMNiGRC mark"
                        width={26}
                        height={26}
                        className="w-6.5 h-6.5 shrink-0"
                        priority
                      />
                      <div>
                        <span className="text-xs font-bold text-navy-900 dark:text-white block leading-tight">
                          OMNiGRC DPDP Workspace Flow
                        </span>
                        <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300">
                          Illustrative Structure • Advisory AI + Human Approval
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#006c4d] dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 px-2.5 py-0.5 rounded-full">
                      ISO 27001 / SOC 2 Crosswalk
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="rounded-xl bg-slate-50/90 dark:bg-navy-900/70 border border-slate-200/90 dark:border-navy-700 p-3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-[#b83d00] dark:text-amber uppercase block">
                        01 • Notices &amp; Data
                      </span>
                      <p className="text-xs font-bold text-navy-900 dark:text-white">
                        PII &amp; Notice Catalog
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        Versioned notices, data stores, and purpose records in one view.
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50/90 dark:bg-navy-900/70 border border-slate-200/90 dark:border-navy-700 p-3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-[#006c4d] dark:text-teal-300 uppercase block">
                        02 • Processors
                      </span>
                      <p className="text-xs font-bold text-navy-900 dark:text-white">
                        Vendor &amp; DPA Register
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        Track third-party processors, DPAs, and periodic reviews.
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50/90 dark:bg-navy-900/70 border border-slate-200/90 dark:border-navy-700 p-3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 uppercase block">
                        03 • Section 8
                      </span>
                      <p className="text-xs font-bold text-navy-900 dark:text-white">
                        Safeguards &amp; Escalation
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                        Crosswalk controls and maintain breach escalation records.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Sticky Lead Form */}
              <div className="lg:col-span-5 w-full">
                <div className="lg:sticky lg:top-24">
                  <DpdpLeadForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Note: External Proof Strip omitted until approved customer logos/metrics are supplied */}

        {/* 3. Three Outcome Cards */}
        <section className="w-full py-10 sm:py-12 border-t border-slate-200/80 dark:border-navy-700/80 bg-white/90 dark:bg-[#0A111F]/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {OUTCOME_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-slate-50/70 dark:bg-[#16233F]/80 flex items-start gap-3.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${card.accentBg} ${card.accentText} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-sm sm:text-base font-bold text-navy-900 dark:text-white leading-snug">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Before-and-After Comparison */}
        <CampaignChallenges framework="DPDP" />

        {/* 5. What You Will See in the Demo (6-Point Agenda) */}
        <section className="w-full py-12 sm:py-16 border-t border-slate-200/80 dark:border-navy-700/80 bg-white/90 dark:bg-[#0A111F]/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-9 sm:mb-11">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/40 border border-orange-200/80 dark:border-orange-800/50 text-xs font-semibold text-[#b83d00] dark:text-amber mb-3">
                <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                <span>20-Minute Walkthrough Agenda</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white tracking-tight">
                What You Will See in the Demo
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Six practical workflows tailored to your personal data systems, vendor register, and safeguard scope.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {DEMO_AGENDA_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#16233F]/90 shadow-2xs flex items-start gap-3.5 hover:border-[#006c4d]/45 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-[#006c4d] dark:text-teal-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#b83d00] dark:text-amber block">
                        Agenda {item.step}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-navy-900 dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Three Product Screenshot Cards + Interactive Sample Preview */}
        <section className="w-full py-12 sm:py-16 border-t border-slate-200/80 dark:border-navy-700/80 bg-slate-50/85 dark:bg-navy-950/75">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <DpdpProductVisuals />

            <div className="pt-2">
              <CampaignWorkflowVisual framework="DPDP" />
            </div>
          </div>
        </section>

        {/* 7. Compact Statutory Alignment & Team Fit Summary */}
        <section className="w-full py-12 sm:py-14 border-t border-slate-200/80 dark:border-navy-700/80 bg-white/90 dark:bg-[#0A111F]/90">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#006c4d] dark:text-teal-400 block">
                  Statutory Structure Alignment
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white tracking-tight">
                  Key DPDP Act 2023 Provisions Mapped in OMNiGRC
                </h2>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 italic max-w-sm">
                * Operational alignment only; does not constitute legal advice or statutory interpretation.
              </p>
            </div>

            {/* Compact Statutory Matrix Table */}
            <div className="rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#16233F]/90 overflow-hidden shadow-2xs divide-y divide-slate-200 dark:divide-navy-800">
              {STATUTORY_ROWS.map((row) => (
                <div
                  key={row.section}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 p-4 sm:px-6 items-center"
                >
                  <div className="md:col-span-3">
                    <span className="inline-block font-mono text-xs font-bold text-[#b83d00] dark:text-amber bg-orange-50 dark:bg-orange-950/50 border border-orange-200/70 dark:border-orange-800/50 px-2.5 py-0.5 rounded-full">
                      {row.section}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                      {row.focus}
                    </h3>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {row.scope}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Team Fit Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-700 dark:text-slate-300">
              <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#16233F]/80 border border-slate-200 dark:border-navy-700">
                <p className="font-bold text-navy-900 dark:text-white">Lean Security &amp; GRC Teams</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">
                  Track risk registers, processor records, and review evidence without consulting overhead.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#16233F]/80 border border-slate-200 dark:border-navy-700">
                <p className="font-bold text-navy-900 dark:text-white">Growing SaaS &amp; Cloud Products</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">
                  Organize PII flows, notice records, and vendor oversight as product data grows.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#16233F]/80 border border-slate-200 dark:border-navy-700">
                <p className="font-bold text-navy-900 dark:text-white">Multi-Framework Leads</p>
                <p className="text-slate-600 dark:text-slate-300 mt-1">
                  Crosswalk technical safeguards across DPDP, ISO 27001, and SOC 2 without duplicate effort.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <DpdpFaq />

        {/* 9. Final CTA & Next Steps */}
        <section className="w-full py-12 sm:py-16 border-t border-slate-200/80 dark:border-navy-700/80 bg-slate-50/85 dark:bg-navy-900/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-1.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#006c4d] dark:text-teal-400 block">
                Next Steps
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white tracking-tight">
                What Happens Next
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#16233F]/90 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-500/15 text-[#b83d00] dark:text-orange-400 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#006c4d] dark:text-teal-300 block">
                        Step {item.step}
                      </span>
                      <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#16233F]/95 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <span className="inline-flex items-center text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FAB60A]/20 text-navy-900 dark:bg-amber-950/40 dark:text-amber-300 border border-[#FAB60A]/40 dark:border-amber-800/50 w-fit">
                  Transparent Commercial Scoping
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-navy-900 dark:text-white">
                  Ready to review your DPDP scope in 20 minutes?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                  Scope a 20-minute walkthrough around your target DPDP workflows, entity structure, and deployment preferences.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto shrink-0">
                <a
                  href="#lead-form"
                  className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#ce4700] hover:bg-[#b83d00] text-white font-bold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ce4700] focus:ring-offset-2 transition-all"
                >
                  <span>Book a 20-Min Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-slate-700 dark:text-slate-300 font-mono">
                  Prefer email first?{" "}
                  <a
                    href="mailto:contact@omnigrc.co?subject=DPDP%20Walkthrough%20Enquiry"
                    aria-label="Email OMNiGRC at contact@omnigrc.co regarding DPDP compliance"
                    className="font-semibold text-[#006c4d] dark:text-teal-300 underline hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] rounded"
                  >
                    contact@omnigrc.co
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Streamlined Compliant Footer (pb-24 on mobile clears MobileStickyCta) */}
      <footer className="w-full border-t border-slate-200/80 dark:border-navy-700/80 bg-white/85 dark:bg-[#0A111F]/90 backdrop-blur-sm pt-6 pb-24 sm:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="text-[11px] text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              <strong className="font-semibold text-slate-800 dark:text-slate-200">Notice:</strong> OMNiGRC is a governance,
              risk, and compliance software platform designed to assist organisations with internal workflows and documentation.
              It does not provide legal advice, statutory certification, or legal representation. Consult qualified legal counsel
              for DPDP statutory interpretations.
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 text-[11px] sm:text-xs text-slate-700 dark:text-slate-300">
              <Link href="/privacy-policy" className="hover:text-navy-900 dark:hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-slate-400 dark:text-navy-600" aria-hidden="true">•</span>
              <Link href="/terms-of-service" className="hover:text-navy-900 dark:hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span className="text-slate-400 dark:text-navy-600" aria-hidden="true">•</span>
              <Link href="/contact-us" className="hover:text-navy-900 dark:hover:text-white transition-colors">
                Contact
              </Link>
              <span className="text-slate-400 dark:text-navy-600" aria-hidden="true">•</span>
              <Image
                src="/images/Powered-By-AravInnovation.png"
                alt="Powered by Arav Innovations"
                width={115}
                height={30}
                className="h-6 w-auto object-contain"
              />
              <span className="text-slate-600 dark:text-slate-300">
                &copy; {new Date().getFullYear()} OMNiGRC
              </span>
            </div>
          </div>
        </div>
      </footer>

      <MobileStickyCta formId="lead-form" label="Book a 20-Min Demo" />
    </div>
  );
}
