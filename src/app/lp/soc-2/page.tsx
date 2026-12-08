import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  ArrowRight,
  Info,
  Send,
  UserCheck,
  MonitorPlay,
  Layers,
} from "lucide-react";
import { CampaignHeader } from "@/components/lp/CampaignHeader";
import { CustomerProofSection } from "@/components/lp/CustomerProofSection";
import {
  Soc2OverviewSection,
  Soc2ScopeExplorer,
  Soc2MappingAndRiskSection,
  Soc2EvidenceLifecycleSection,
  Soc2AuditCollaborationSection,
} from "@/components/lp/soc2/Soc2VisualDiagrams";
import { Soc2LeadForm } from "@/components/lp/soc2/Soc2LeadForm";
import { Soc2Faq } from "@/components/lp/soc2/Soc2Faq";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";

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

const NEXT_STEPS = [
  {
    step: "01",
    title: "Share Target Criteria",
    desc: "Indicate Security plus Availability, Processing Integrity, Confidentiality, or Privacy scope.",
    icon: Send,
  },
  {
    step: "02",
    title: "20-Min Live Walkthrough",
    desc: "Review criteria mapping, 5×5 risk linking, and 30/60/90-day evidence tracking live.",
    icon: MonitorPlay,
  },
  {
    step: "03",
    title: "Aligned Roadmap & Quote",
    desc: "Receive clear scoping matched to your observation period and framework needs.",
    icon: UserCheck,
  },
];

const HERO_PILLARS = [
  { label: "TRUST SCOPE", value: "CC1–CC9 + 4 Optional" },
  { label: "RISK MODEL", value: "5×5 Asset Scoring" },
  { label: "EVIDENCE CADENCE", value: "Rolling 30 / 60 / 90d" },
  { label: "HUMAN OVERSIGHT", value: "Mandatory Sign-Off" },
];

export default function Soc2LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 font-sans selection:bg-[#f7d7b0] selection:text-stone-950">
      <CampaignHeader
        frameworkName="SOC 2 Readiness"
        badgeText="AICPA Trust Services Criteria"
        formId="lead-form"
        containerClassName="max-w-none xl:px-12"
      />

      <main className="flex-1 w-full bg-white">
        {/* 1. Hero — Full-Screen White Audit Intelligence + White Dashboard Visual + Demo Form */}
        <section
          aria-labelledby="soc2-hero-heading"
          className="w-full bg-white text-stone-900 border-b border-[#2e936f]/30"
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-5 sm:py-6 lg:py-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-7 xl:col-span-7 space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d]">
                    <Layers className="w-3.5 h-3.5 text-[#2e936f]" aria-hidden="true" />
                    <span>Audit Intelligence &amp; Map-Once Assurance</span>
                  </div>

                  <h1
                    id="soc2-hero-heading"
                    className="text-3xl sm:text-4xl lg:text-[2.25rem] xl:text-[2.5rem] font-extrabold text-stone-900 tracking-tight leading-[1.12]"
                  >
                    SOC 2 Type I &amp; II Readiness{" "}
                    <span className="text-[#2e936f]">Without Evidence Chaos</span>
                  </h1>

                  <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed max-w-2xl">
                    Unify Trust Services Criteria, asset-linked 5×5 risks, rolling owner cadences, and CPA-ready workpapers on one white-canvas enterprise workspace—with mandatory human sign-off.
                  </p>
                </div>

                <figure className="space-y-1.5">
                  <div className="rounded-xl border border-[#2e936f]/35 bg-white overflow-hidden shadow-sm max-w-[660px] xl:max-w-[740px]">
                    <Image
                      src="/images/lp/soc2-compliance-dashboard-visual.png"
                      alt="Illustrative SOC 2 Type II Compliance Intelligence Workspace on a white interface showing CC1 through CC9 readiness tracks, Map-Once control crosswalk with human approval, and rolling 30, 60, and 90-day evidence references"
                      width={1600}
                      height={1000}
                      priority
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="w-full h-auto max-h-[385px] xl:max-h-[430px] object-contain block"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-600 px-1 max-w-[660px] xl:max-w-[740px]">
                    <span className="inline-flex items-center gap-1.5 text-[#b8451a] font-semibold">
                      <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Illustrative Visual Concept — Not a Live Product Capture
                    </span>
                    <span className="text-stone-500">
                      CC1–CC9 • Crosswalk Graph • Evidence Reference Index
                    </span>
                  </figcaption>
                </figure>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#2e936f]/25">
                  {HERO_PILLARS.map((pillar) => (
                    <div key={pillar.label}>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                        {pillar.label}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-stone-900 mt-0.5 block">
                        {pillar.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-20">
                <Soc2LeadForm />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Customer Trust & Platform Architecture */}
        <CustomerProofSection
          framework="SOC2"
          containerClassName="max-w-none xl:px-12"
        />

        {/* 3. SOC 2 Overview — Concise Gap vs. Operating Assurance */}
        <Soc2OverviewSection />

        {/* 4. Control Readiness — Interactive Trust Services Criteria Explorer */}
        <Soc2ScopeExplorer />

        {/* 5. Risk & Control Mapping — Crosswalk Graph + 5x5 Matrix */}
        <Soc2MappingAndRiskSection />

        {/* 6. Evidence Lifecycle — Rolling 30/60/90-Day Cadence */}
        <Soc2EvidenceLifecycleSection />

        {/* 7. Audit Collaboration — Internal Team vs. Independent CPA */}
        <Soc2AuditCollaborationSection />

        {/* 8. FAQ — Essential Questions Only */}
        <Soc2Faq />

        {/* 9. Final CTA — Clean White Surface */}
        <section
          aria-labelledby="soc2-closing-heading"
          className="w-full py-12 sm:py-16 bg-white text-stone-900 border-t border-stone-200"
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200 border-y border-stone-200">
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex items-start gap-3.5"
                  >
                    <Icon
                      className="w-5 h-5 text-[#b8451a] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#006c4d] block">
                        Step {item.step}
                      </span>
                      <h3 className="text-sm font-bold text-stone-900 mt-0.5">{item.title}</h3>
                      <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#b8451a] uppercase tracking-wider font-mono">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Transparent Commercial Scoping</span>
                </span>
                <h2
                  id="soc2-closing-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
                >
                  Ready to scope SOC 2 readiness in 20 minutes?
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  Review target Trust Services Criteria, observation dates, and CPA handoff directly with our team.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2.5 w-full sm:w-auto shrink-0">
                <a
                  href="#lead-form"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#b8451a] hover:opacity-90 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#b8451a] focus:ring-offset-2"
                >
                  <span>Book a 20-Min Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-stone-700 font-mono">
                  Prefer email first?{" "}
                  <a
                    href="mailto:contact@omnigrc.co?subject=SOC%202%20Walkthrough%20Enquiry"
                    aria-label="Email OMNiGRC at contact@omnigrc.co regarding SOC 2"
                    className="font-semibold text-[#006c4d] underline hover:text-[#b8451a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] rounded"
                  >
                    contact@omnigrc.co
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full bg-white text-stone-600 border-t border-stone-200 pt-7 pb-24 sm:pb-7">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p>© {new Date().getFullYear()} OMNiGRC. All rights reserved.</p>
            <Image
              src="/images/Powered-By-AravInnovation.png"
              alt="Powered by Arav Innovations"
              width={130}
              height={34}
              loading="eager"
              className="h-6 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="text-stone-700 hover:text-[#b8451a] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="text-stone-700 hover:text-[#b8451a] transition-colors"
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
