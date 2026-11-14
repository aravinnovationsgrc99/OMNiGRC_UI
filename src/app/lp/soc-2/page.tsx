import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  FileSpreadsheet,
  ArrowRight,
  Layers,
  Lock,
  FileCheck2,
  Info,
  Server,
  KeyRound,
  FileText,
  Clock,
  Compass,
  Cpu,
  Check,
  Building,
} from "lucide-react";
import { CampaignHeader } from "@/components/lp/CampaignHeader";
import { CampaignWorkflowVisual } from "@/components/lp/CampaignWorkflowVisual";
import { CampaignChallenges } from "@/components/lp/CampaignChallenges";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";
import { Soc2LeadForm } from "@/components/lp/soc2/Soc2LeadForm";
import { Soc2Faq } from "@/components/lp/soc2/Soc2Faq";

export const metadata: Metadata = {
  title: "Continuous SOC 2 Type II Compliance Software | OMNiGRC",
  description:
    "Organize SOC 2 Type II compliance, Common Criteria (CC1-CC9) mapping, 30/60/90-day testing cadences, and CPA auditor workpapers in one unified platform.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Soc2LandingPage() {
  return (
    <div className="min-h-screen bg-white text-stone-800 antialiased selection:bg-[#f7d7b0] selection:text-[#f15e1c]">
      {/* 1. Dedicated Minimal Landing Header */}
      <CampaignHeader frameworkName="SOC 2 Type II" badgeText="Trust Services Criteria" />

      <main className="relative overflow-hidden">
        {/* Subtle Background Gradient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#f7d7b0]/25 via-transparent to-transparent pointer-events-none -z-10" />

        {/* 2. Top CPA Audit Notice Disclaimer */}
        <div className="w-full bg-[#f7d7b0]/35 border-b border-[#f7d7b0]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center gap-2 text-center text-xs text-stone-700">
            <Info className="w-3.5 h-3.5 text-[#f15e1c] shrink-0" />
            <span>
              <strong>Continuous Type II Audit Readiness:</strong> OMNiGRC provides compliance software; official attestation is conducted by an independent licensed CPA firm.
            </span>
          </div>
        </div>

        {/* 3. Hero Section (Desktop Two-Column / Mobile Stacked) */}
        <section className="relative pt-8 sm:pt-12 pb-14 lg:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Hero Copy & Value Proposition */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-8">
                {/* Framework Readiness Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/50 text-xs font-semibold text-[#f15e1c]">
                  <ShieldCheck className="w-4 h-4 text-[#2e936f]" />
                  <span>AICPA SOC 2 Type II Examination Workspace</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.15]">
                  Run Continuous SOC 2 Type II Compliance{" "}
                  <span className="text-[#f15e1c]">
                    Without Audit Scrambles or Spreadsheets
                  </span>
                </h1>

                {/* Supporting Copy */}
                <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl">
                  OMNiGRC helps cloud SaaS companies maintain rolling 30/60/90-day testing cadences across AICPA Common Criteria (CC1–CC9), organize verified evidence links, and deliver defensible workpapers directly to external CPA auditors.
                </p>

                {/* Notice Box */}
                <div className="p-4 rounded-xl bg-[#f7d7b0]/20 border border-[#f7d7b0] flex items-start gap-3 text-xs sm:text-sm text-stone-700">
                  <FileSpreadsheet className="w-5 h-5 text-[#f15e1c] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-stone-900">Eliminate observation window gaps: </span>
                    Avoid audit exceptions caused by missed access reviews or unpatched CVE SLAs with automated cadence monitoring and supervisor sign-offs.
                  </div>
                </div>

                {/* High-Level Trust Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                    <span>Common Criteria CC1–CC9</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                    <span>30/60/90-Day Cadences</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
                    <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                    <span>Zero Data Cloning Model</span>
                  </div>
                </div>

                {/* Mobile Quick Action Link */}
                <div className="block lg:hidden pt-2">
                  <a
                    href="#lead-form"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-[#f15e1c] text-white font-bold text-sm shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-[#f15e1c] focus:ring-offset-2 transition-all"
                  >
                    <span>Schedule 20-Min Walkthrough</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Lead Capture Form */}
              <div className="lg:col-span-5 w-full">
                <div className="sticky top-24">
                  <Soc2LeadForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Compliance Challenges vs OMNiGRC Solution */}
        <CampaignChallenges framework="SOC2" />

        {/* 5. Core Capabilities (Three Ways OMNiGRC Simplifies SOC 2) */}
        <section className="py-14 sm:py-20 bg-white border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2e936f] block mb-2">
                Operational Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
                Three Pillars of Continuous SOC 2 Governance
              </h2>
              <p className="text-sm sm:text-base text-stone-600 mt-2">
                Move beyond static screenshot checklists to an active, verifiable compliance operating system.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Capability 1: Common Criteria Mapping */}
              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#f7d7b0] shadow-xs flex flex-col justify-between hover:border-[#f15e1c]/40 transition-colors">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#f7d7b0]/35 flex items-center justify-center text-[#f15e1c]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#f15e1c] uppercase tracking-wider block mb-1">
                      Trust Services Criteria
                    </span>
                    <h3 className="text-lg font-bold text-stone-900">
                      Common Criteria Mapping (CC1–CC9)
                    </h3>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Map internal security policies, IAM configurations, and infrastructure controls directly to AICPA criteria. Crosswalk once to satisfy both SOC 2 and ISO 27001 Annex A clauses simultaneously.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f7d7b0]/60 text-xs text-stone-500 flex items-center gap-1.5 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                  <span>Supports Security, Availability &amp; Privacy</span>
                </div>
              </div>

              {/* Capability 2: 30/60/90-Day Cadence Engine */}
              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#f7d7b0] shadow-xs flex flex-col justify-between hover:border-[#2e936f]/40 transition-colors">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#2e936f]/15 flex items-center justify-center text-[#2e936f]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#2e936f] uppercase tracking-wider block mb-1">
                      Observation Window Engine
                    </span>
                    <h3 className="text-lg font-bold text-stone-900">
                      30/60/90-Day Testing Cadences
                    </h3>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Prevent observation window gaps. The Compliance Board tracks access reviews, vulnerability remediations, and disaster recovery drills with automated supervisor review pings and timestamps.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f7d7b0]/60 text-xs text-stone-500 flex items-center gap-1.5 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                  <span>Eliminates audit-period evidence lapses</span>
                </div>
              </div>

              {/* Capability 3: Reference-Index Evidence Vault */}
              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#f7d7b0] shadow-xs flex flex-col justify-between hover:border-[#fab60a]/60 transition-colors">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#fab60a]/20 flex items-center justify-center text-[#f15e1c]">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#f15e1c] uppercase tracking-wider block mb-1">
                      CPA Audit Readiness
                    </span>
                    <h3 className="text-lg font-bold text-stone-900">
                      Reference-Index Evidence Vault
                    </h3>
                  </div>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    Provide auditors with verified cryptographic SHA-256 evidence links and review workpapers without duplicating sensitive customer database contents into the platform.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#f7d7b0]/60 text-xs text-stone-500 flex items-center gap-1.5 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#2e936f] shrink-0" />
                  <span>Scoped, verifiable auditor workpapers</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Live Product Visualization (Interactive Compliance Workspace) */}
        <section className="py-14 sm:py-20 bg-stone-50 border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#f15e1c] block mb-2">
                Interactive Product Demonstration
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight">
                Inside OMNiGRC: The SOC 2 Governance Engine
              </h2>
              <p className="text-sm sm:text-base text-stone-600 mt-2">
                Explore an authentic interactive workflow demonstration showing how controls, evidence hashes, and review cadences operate in real time.
              </p>
            </div>

            <CampaignWorkflowVisual framework="SOC2" />
          </div>
        </section>

        {/* 7. Framework Coverage: AICPA Trust Services Criteria */}
        <section className="py-14 sm:py-20 bg-white border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2e936f] block mb-2">
                Criteria Breakdown
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                Complete Coverage of AICPA Trust Services Criteria
              </h2>
              <p className="text-sm sm:text-base text-stone-600 mt-2">
                Organized directly around the Common Criteria requirements evaluated by independent CPA auditors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* CC1 - CC5 */}
              <div className="p-5 rounded-2xl bg-[#f7d7b0]/15 border border-[#f7d7b0] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#f7d7b0] flex items-center justify-center text-[#f15e1c]">
                    <Building className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#f15e1c] bg-[#f7d7b0]/40 px-2 py-0.5 rounded-full font-mono">
                    CC1 – CC5
                  </span>
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  Control Environment &amp; Risk Assessment
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Integrity, ethical values, board oversight, organizational structure, risk identification, and fraud risk evaluation.
                </p>
              </div>

              {/* CC6 */}
              <div className="p-5 rounded-2xl bg-[#f7d7b0]/15 border border-[#f7d7b0] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#f7d7b0] flex items-center justify-center text-[#2e936f]">
                    <KeyRound className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#2e936f] bg-[#2e936f]/15 px-2 py-0.5 rounded-full font-mono">
                    CC6.0
                  </span>
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  Logical &amp; Physical Access Controls
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Role-based access controls, MFA enforcement, credential lifecycle, boundary protection, and data transmission safeguards.
                </p>
              </div>

              {/* CC7 */}
              <div className="p-5 rounded-2xl bg-[#f7d7b0]/15 border border-[#f7d7b0] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#f7d7b0] flex items-center justify-center text-[#fab60a]">
                    <Server className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#f15e1c] bg-[#f7d7b0]/40 px-2 py-0.5 rounded-full font-mono">
                    CC7.0
                  </span>
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  System Operations &amp; Incident SLAs
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Vulnerability detection, patch management SLAs, incident containment procedures, and disaster recovery testing.
                </p>
              </div>

              {/* CC8 - CC9 */}
              <div className="p-5 rounded-2xl bg-[#f7d7b0]/15 border border-[#f7d7b0] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#f7d7b0] flex items-center justify-center text-[#f15e1c]">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#f15e1c] bg-[#f7d7b0]/40 px-2 py-0.5 rounded-full font-mono">
                    CC8 – CC9
                  </span>
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  Change Management &amp; Vendor Mitigation
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Code review gates, deployment testing, rollback procedures, and third-party vendor sub-processor risk oversight.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Audience Relevance: Built for SaaS Founders & Security Engineers */}
        <section className="py-14 sm:py-20 bg-stone-50 border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                Built for High-Growth Tech Teams Selling to Enterprises
              </h2>
              <p className="text-sm sm:text-base text-stone-600 mt-2">
                Designed to help engineering and security teams achieve SOC 2 Type II compliance without hiring an army of consultants or getting bogged down in manual busywork.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#f7d7b0]/30 flex items-center justify-center text-[#f15e1c]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  SaaS Founders &amp; CTOs
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Unblock enterprise deals by proving robust operational security without distracting your core product engineering team.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#2e936f]/15 flex items-center justify-center text-[#2e936f]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  SecOps &amp; Cloud Engineers
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Maintain continuous 30/60/90-day testing cadences and keep evidence cryptographically logged year-round.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#fab60a]/20 flex items-center justify-center text-[#f15e1c]">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">
                  Audit Coordinators
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Share indexed, read-only workpaper references with external CPA auditors without giving unmonitored infrastructure access.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. SOC 2 FAQ Section */}
        <Soc2Faq />

        {/* 10. Commercial Proposal & Final Conversion Action Banner */}
        <section className="py-14 bg-[#f7d7b0]/25 border-y border-[#f7d7b0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f15e1c] uppercase tracking-wider font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Transparent Commercial Proposal
                </div>
                <h3 className="text-base sm:text-xl font-bold text-stone-900">
                  Need a tailored commercial quote for your SOC 2 audit cycle?
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  Schedule a 20-minute walkthrough to review your target Trust Services Criteria, audit timeline, and infrastructure footprint. We provide a transparent quote tailored to your exact needs.
                </p>
              </div>
              <a
                href="#lead-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2e936f] hover:bg-[#25785a] text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow focus:outline-none focus:ring-2 focus:ring-[#2e936f] focus:ring-offset-2 transition-all shrink-0 cursor-pointer"
              >
                <span>Book a 20-Min Demo</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Minimal Landing Page Footer */}
      <footer className="w-full bg-white border-t border-stone-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 font-mono">
          <p>© {new Date().getFullYear()} OMNiGRC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-stone-600 hover:text-[#f15e1c] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-stone-600 hover:text-[#f15e1c] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>

      {/* 12. Mobile Sticky Conversion Bar */}
      <MobileStickyCta formId="lead-form" label="Book a 20-Min Demo" />
    </div>
  );
}
