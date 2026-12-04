import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight,
  Layers,
  Lock,
  Info,
  ClipboardList,
  CalendarCheck,
  FileCheck2,
  Server,
  FolderKanban,
  Send,
  UserCheck,
  MonitorPlay,
} from "lucide-react";
import { CampaignHeader } from "@/components/lp/CampaignHeader";
import { CampaignWorkflowVisual } from "@/components/lp/CampaignWorkflowVisual";
import { CampaignChallenges } from "@/components/lp/CampaignChallenges";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";
import {
  ProductScreenshotSlots,
  type ScreenshotSlotItem,
} from "@/components/lp/ProductScreenshotSlots";
import { Soc2LeadForm } from "@/components/lp/soc2/Soc2LeadForm";
import { Soc2Faq } from "@/components/lp/soc2/Soc2Faq";

export const metadata: Metadata = {
  title: "Continuous SOC 2 Type II Compliance Software",
  description:
    "Organize SOC 2 Type II compliance, Common Criteria (CC1-CC9) mapping, 30/60/90-day testing cadences, and CPA auditor workpapers in one unified platform.",
  alternates: {
    canonical: "https://www.omnigrc.co/lp/soc-2",
  },
  openGraph: {
    title: "Continuous SOC 2 Type II Compliance Software | OMNiGRC",
    description:
      "Organize AICPA Common Criteria (CC1-CC9), track 30/60/90-day testing cadences, and prepare structured evidence references for your external CPA auditor.",
    url: "https://www.omnigrc.co/lp/soc-2",
    siteName: "OMNiGRC",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const OUTCOME_CARDS = [
  {
    icon: FileSpreadsheet,
    accentBg: "bg-[#f7d7b0]/35",
    accentText: "text-[#b83d00]",
    title: "Eliminate Audit Scrambles",
    desc: "Replace scattered folders and ad-hoc checklists with structured control workflows.",
  },
  {
    icon: CalendarCheck,
    accentBg: "bg-[#2e936f]/15",
    accentText: "text-[#006c4d]",
    title: "Keep Type II Windows on Track",
    desc: "Track 30/60/90-day access reviews, vulnerability fixes, and recovery checks by owner.",
  },
  {
    icon: Lock,
    accentBg: "bg-[#fab60a]/20",
    accentText: "text-[#b83d00]",
    title: "Hand Off Clean Workpapers",
    desc: "Organize external evidence links and sign-offs mapped directly to CC1–CC9.",
  },
];

const DEMO_AGENDA_ITEMS = [
  {
    step: "01",
    icon: Server,
    title: "Asset & Scope Inventory",
    desc: "Connect cloud systems, SaaS tools, and data flows inside your audit boundary.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "5x5 Risk Register",
    desc: "Score operational and vendor risks and attach mitigation plans to controls.",
  },
  {
    step: "03",
    icon: Layers,
    title: "Common Criteria Mapping",
    desc: "Map policies once to CC1–CC9 and crosswalk to ISO 27001 or DPDP with human sign-off.",
  },
  {
    step: "04",
    icon: CalendarCheck,
    title: "30/60/90-Day Compliance Board",
    desc: "Assign recurring testing cadences and track overdue checks across owners.",
  },
  {
    step: "05",
    icon: FolderKanban,
    title: "Evidence Reference Index",
    desc: "Link external document pointers, timestamps, and approval history cleanly.",
  },
  {
    step: "06",
    icon: FileCheck2,
    title: "CPA Auditor Workpapers",
    desc: "Structure CC1–CC9 evidence packages and corrective action (CAPA) tracking.",
  },
];

const SOC2_SCREENSHOT_SLOTS: ScreenshotSlotItem[] = [
  {
    slotNumber: "Screen 01",
    badge: "Testing Cadence",
    title: "Compliance Board",
    moduleTag: "30/60/90-Day View",
    caption:
      "Track rolling access reviews, vulnerability checks, and backup drills by control owner.",
    highlights: ["Owner assignments", "Monthly & quarterly cadences"],
    icon: CalendarCheck,
  },
  {
    slotNumber: "Screen 02",
    badge: "Evidence Index",
    title: "Evidence Vault",
    moduleTag: "Reference Layer",
    caption:
      "Maintain a centralized index of external document links, timestamps, and review sign-offs.",
    highlights: ["External reference URIs", "Review status history"],
    icon: Lock,
  },
  {
    slotNumber: "Screen 03",
    badge: "CPA Readiness",
    title: "Auditor Workpapers",
    moduleTag: "CC1–CC9 Scope",
    caption:
      "Compile clause-mapped evidence sets and remediation records ahead of external CPA review.",
    highlights: ["CC1–CC9 control alignment", "CAPA exception tracking"],
    icon: FileCheck2,
  },
];

const CRITERIA_ROWS = [
  {
    code: "CC1 – CC5",
    area: "Control Environment & Risk",
    scope: "Governance policies, oversight roles, 5x5 risk scoring, and treatment decisions.",
  },
  {
    code: "CC6.0",
    area: "Logical & Physical Access",
    scope: "Role-based access reviews, MFA enforcement checks, and credential sign-offs.",
  },
  {
    code: "CC7.0",
    area: "System Operations & Incidents",
    scope: "Vulnerability remediation tracking, incident logs, and recovery drills.",
  },
  {
    code: "CC8 – CC9",
    area: "Change & Vendor Risk",
    scope: "Deployment approval records, change reviews, and third-party vendor registers.",
  },
];

const NEXT_STEPS = [
  {
    step: "01",
    icon: Send,
    title: "Submit your request",
    desc: "Share your corporate email, phone number, and company details.",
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
    desc: "Explore workflows in a 20-minute walkthrough and align on next steps.",
  },
];

export default function Soc2LandingPage() {
  return (
    <div className="min-h-screen bg-white text-stone-800 antialiased selection:bg-[#f7d7b0] selection:text-[#b83d00]">
      {/* 1. Top Bar */}
      <CampaignHeader frameworkName="SOC 2 Type II" badgeText="Trust Services Criteria" />

      <main className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 bg-gradient-to-b from-[#f7d7b0]/20 via-transparent to-transparent pointer-events-none -z-10"
        />

        {/* CPA Audit Notice Bar */}
        <div className="w-full bg-[#f7d7b0]/35 border-b border-[#f7d7b0]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-center text-xs text-stone-800">
            <Info className="w-3.5 h-3.5 text-[#b83d00] shrink-0" aria-hidden="true" />
            <span>
              <strong>Continuous Type II Audit Readiness:</strong> OMNiGRC provides compliance software; official SOC 2 attestation reports are issued solely by an independent licensed CPA firm.
            </span>
          </div>
        </div>

        {/* 2. Hero with Product Visual & Lead Form */}
        <section className="relative pt-7 sm:pt-10 pb-10 lg:pb-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Headline, Supporting Copy & Product Preview Visual */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/50 text-xs font-semibold text-[#b83d00]">
                  <ShieldCheck className="w-4 h-4 text-[#006c4d]" aria-hidden="true" />
                  <span>AICPA SOC 2 Type II Readiness Workspace</span>
                </div>

                {/* Exact Headline Preserved */}
                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-stone-900 leading-[1.13]">
                  Run Continuous SOC 2 Type II Compliance{" "}
                  <span className="text-[#f15e1c]">
                    Without Audit Scrambles or Spreadsheets
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl">
                  Stay audit-ready all year without chasing screenshots in shared folders. Map AICPA Common Criteria (CC1–CC9), track 30/60/90-day cadences, and organize CPA workpapers in one place.
                </p>

                {/* Inline Key Capabilities Strip */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-stone-700">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0" aria-hidden="true" />
                    <span>Common Criteria CC1–CC9</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0" aria-hidden="true" />
                    <span>30/60/90-Day Cadences</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#006c4d] shrink-0" aria-hidden="true" />
                    <span>Structured Evidence Index</span>
                  </div>
                </div>

                {/* Mobile Primary Jump CTA (places conversion button right above form on mobile) */}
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
                <div className="rounded-2xl border border-stone-200 bg-stone-50/90 p-4 sm:p-5 space-y-3.5 shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-stone-200/80">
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
                        <span className="text-xs font-bold text-stone-900 block leading-tight">
                          OMNiGRC SOC 2 Workspace Flow
                        </span>
                        <span className="text-[11px] font-mono text-stone-600">
                          Illustrative Structure • Advisory AI + Human Approval
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#006c4d] bg-[#2e936f]/10 border border-[#2e936f]/25 px-2.5 py-0.5 rounded-full">
                      6-Framework Crosswalk
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="rounded-xl bg-white border border-stone-200 p-3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-[#b83d00] uppercase block">
                        01 • Map Controls
                      </span>
                      <p className="text-xs font-bold text-stone-900">
                        AICPA CC1–CC9 Scope
                      </p>
                      <p className="text-[11px] text-stone-600 leading-snug">
                        Link policies, assets, and risks once across standards.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white border border-stone-200 p-3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-[#006c4d] uppercase block">
                        02 • Track Cadence
                      </span>
                      <p className="text-xs font-bold text-stone-900">
                        30/60/90-Day Board
                      </p>
                      <p className="text-[11px] text-stone-600 leading-snug">
                        Assign control owners and scheduled Type II reviews.
                      </p>
                    </div>

                    <div className="rounded-xl bg-white border border-stone-200 p-3 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-stone-700 uppercase block">
                        03 • Prep Workpapers
                      </span>
                      <p className="text-xs font-bold text-stone-900">
                        CPA Evidence Index
                      </p>
                      <p className="text-[11px] text-stone-600 leading-snug">
                        Organize document pointers and sign-offs for audit review.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Prominent Sticky Lead Form */}
              <div className="lg:col-span-5 w-full">
                <div className="lg:sticky lg:top-24">
                  <Soc2LeadForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Note: External Proof Strip omitted until approved customer logos/metrics are supplied */}

        {/* 3. Three Outcome Cards */}
        <section className="py-10 sm:py-12 bg-white border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {OUTCOME_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-5 rounded-2xl border border-[#f7d7b0] bg-[#f7d7b0]/10 flex items-start gap-3.5"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl ${card.accentBg} ${card.accentText} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-sm sm:text-base font-bold text-stone-900 leading-snug">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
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
        <CampaignChallenges framework="SOC2" />

        {/* 5. What You Will See in the Demo (6-Point Agenda) */}
        <section className="py-12 sm:py-16 bg-[#f7d7b0]/15 border-t border-[#f7d7b0]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#f7d7b0] text-xs font-semibold text-[#b83d00] mb-3">
                <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
                <span>20-Minute Walkthrough Agenda</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                What You Will See in the Demo
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-stone-600 mt-2">
                Six core workflows reviewed around your target Trust Services Criteria and team structure.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {DEMO_AGENDA_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-5 rounded-2xl bg-white border border-[#f7d7b0] shadow-2xs flex items-start gap-3.5 hover:border-[#ce4700]/45 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#f7d7b0]/30 text-[#b83d00] flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#006c4d] block">
                        Agenda {item.step}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-stone-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed">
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
        <section className="py-12 sm:py-16 bg-white border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b83d00] block mb-1.5">
                Product Preview Slots
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                Core Views Prepared for Live Demo Walkthroughs
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-stone-600 mt-2">
                Verified product captures will replace these preview frames cleanly. Inspect the sample structure below or book a walkthrough for a live screen share.
              </p>
            </div>

            <ProductScreenshotSlots variant="soc2" items={SOC2_SCREENSHOT_SLOTS} />

            {/* Interactive Illustrative Structure */}
            <div className="pt-4">
              <CampaignWorkflowVisual framework="SOC2" />
            </div>
          </div>
        </section>

        {/* 7. Compact AICPA Criteria & Team Fit Summary */}
        <section className="py-12 sm:py-14 bg-stone-50 border-t border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#006c4d] block">
                  Criteria Coverage
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                  Organized Around AICPA Trust Services Criteria
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                {["Availability", "Confidentiality", "Processing Integrity", "Privacy"].map((tsc) => (
                  <span
                    key={tsc}
                    className="px-2.5 py-1 rounded-full bg-white border border-stone-200 text-stone-700 font-semibold"
                  >
                    + {tsc}
                  </span>
                ))}
              </div>
            </div>

            {/* Compact Criteria Table / Grid */}
            <div className="rounded-2xl border border-[#f7d7b0] bg-white overflow-hidden shadow-2xs divide-y divide-stone-200">
              {CRITERIA_ROWS.map((row) => (
                <div
                  key={row.code}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 p-4 sm:px-6 items-center"
                >
                  <div className="md:col-span-2">
                    <span className="inline-block text-xs font-bold text-[#b83d00] bg-[#f7d7b0]/40 px-2.5 py-0.5 rounded-full font-mono">
                      {row.code}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="text-sm font-bold text-stone-900">{row.area}</h3>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {row.scope}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Team Fit Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-stone-700">
              <div className="p-4 rounded-xl bg-white border border-stone-200">
                <p className="font-bold text-stone-900">SaaS Founders &amp; CTOs</p>
                <p className="text-stone-600 mt-1">
                  Keep enterprise security readiness on track without spreadsheet bottlenecks.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-stone-200">
                <p className="font-bold text-stone-900">SecOps &amp; Cloud Engineers</p>
                <p className="text-stone-600 mt-1">
                  Manage 30/60/90-day recurring checks and remediation deadlines in one board.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-stone-200">
                <p className="font-bold text-stone-900">Audit Coordinators</p>
                <p className="text-stone-600 mt-1">
                  Prepare structured evidence reference packs and workpapers for CPA review.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <Soc2Faq />

        {/* 9. Final CTA & Next Steps */}
        <section className="py-12 sm:py-16 bg-[#f7d7b0]/20 border-y border-[#f7d7b0]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-1.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#006c4d] block">
                Next Steps
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                What Happens Next
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-[#f7d7b0] flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#f7d7b0]/35 text-[#b83d00] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#006c4d] block">
                        Step {item.step}
                      </span>
                      <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
                      <p className="text-xs text-stone-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#f7d7b0] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b83d00] uppercase tracking-wider font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Transparent Commercial Scoping</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
                  Ready to review your SOC 2 scope in 20 minutes?
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  Walk through target Trust Services Criteria, observation timelines, and workspace fit directly with our team.
                </p>
              </div>
              <div className="flex flex-col items-center md:items-end gap-2 w-full sm:w-auto shrink-0">
                <a
                  href="#lead-form"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#006c4d] hover:bg-[#00553c] text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow focus:outline-none focus:ring-2 focus:ring-[#006c4d] focus:ring-offset-2 transition-all cursor-pointer"
                >
                  <span>Book a 20-Min Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-stone-700 font-mono">
                  Prefer email first?{" "}
                  <a
                    href="mailto:contact@omnigrc.co?subject=SOC%202%20Walkthrough%20Enquiry"
                    aria-label="Email OMNiGRC at contact@omnigrc.co regarding SOC 2"
                    className="font-semibold text-[#b83d00] underline hover:text-[#ce4700] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ce4700] rounded"
                  >
                    contact@omnigrc.co
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer (pb-24 clears MobileStickyCta on small screens) */}
      <footer className="w-full bg-white border-t border-stone-200 pt-8 pb-24 sm:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600 font-mono">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p>© {new Date().getFullYear()} OMNiGRC. All rights reserved.</p>
            <Image
              src="/images/Powered-By-AravInnovation.png"
              alt="Powered by Arav Innovations"
              width={130}
              height={34}
              className="h-7 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-stone-700 hover:text-[#ce4700] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-stone-700 hover:text-[#ce4700] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>

      <MobileStickyCta formId="lead-form" label="Book a 20-Min Demo" />
    </div>
  );
}
