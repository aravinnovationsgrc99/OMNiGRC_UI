import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  ArrowRight,
  Info,
  Send,
  MonitorPlay,
  UserCheck,
  Layers,
} from "lucide-react";
import { CampaignHeader } from "@/components/lp/CampaignHeader";
import { CustomerProofSection } from "@/components/lp/CustomerProofSection";
import {
  IsoOverviewSection,
  IsoAnnexAExplorer,
  IsoRiskToSoACrosswalkSection,
  IsoLifecycleAndAuditSection,
} from "@/components/lp/iso27001/IsoVisualDiagrams";
import { IsoLeadForm } from "@/components/lp/iso27001/IsoLeadForm";
import { IsoFaq } from "@/components/lp/iso27001/IsoFaq";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";

export const metadata: Metadata = {
  title: "Run ISO 27001 Without Spreadsheets | OMNiGRC",
  description:
    "Organize ISO 27001 compliance, risk management, Statement of Applicability (SoA), and supporting evidence in one unified platform.",
  alternates: {
    canonical: "https://www.omnigrc.co/lp/iso-27001",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const NEXT_STEPS = [
  {
    step: "01",
    title: "Share Target Audit Scope",
    desc: "Outline your entity scope, ISMS perimeter, and Stage 1/2 target dates.",
    icon: Send,
  },
  {
    step: "02",
    title: "20-Min Live Walkthrough",
    desc: "Explore 5×5 risk treatment linking and all 93 Annex A Statement of Applicability workflows.",
    icon: MonitorPlay,
  },
  {
    step: "03",
    title: "Aligned Onboarding Quote",
    desc: "Confirm rollout milestones tailored cleanly to your internal audit cadence.",
    icon: UserCheck,
  },
];

const HERO_PILLARS = [
  { label: "ANNEX A SCOPE", value: "93 Controls (4 Themes)" },
  { label: "LIVING SOA", value: "Inclusions & Exclusions" },
  { label: "RISK REGISTER", value: "5×5 Asset Treatments" },
  { label: "CERTIFICATION", value: "Accredited Body Audit" },
];

export default function IsoLandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 font-sans selection:bg-[#f7d7b0] selection:text-stone-950">
      <CampaignHeader
        frameworkName="ISO 27001:2022"
        badgeText="ISMS & 93 Annex A Controls"
        formId="lead-form"
        containerClassName="max-w-none xl:px-12"
      />

      <main className="flex-1 w-full bg-white">
        {/* 1. Hero — Full-Screen White ISMS Intelligence + Dedicated Visual + Lead Form */}
        <section
          aria-labelledby="iso-hero-heading"
          className="w-full bg-white text-stone-900 border-b border-[#f7d7b0]"
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-5 sm:py-6 lg:py-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-7 xl:col-span-7 space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a]">
                    <Layers className="w-3.5 h-3.5 text-[#f15e1c]" aria-hidden="true" />
                    <span>ISO/IEC 27001:2022 ISMS Workspace</span>
                  </div>

                  <h1
                    id="iso-hero-heading"
                    className="text-3xl sm:text-4xl lg:text-[2.1rem] xl:text-[2.38rem] font-extrabold text-stone-900 tracking-tight leading-[1.12]"
                  >
                    Run ISO 27001 Without Spreadsheets.{" "}
                    <span className="text-[#f15e1c]">
                      SoA &amp; Risk Connected
                    </span>
                  </h1>

                  <p className="text-sm sm:text-[15px] text-stone-600 leading-relaxed max-w-2xl">
                    Connect organizational assets, 5×5 threat treatments, all 93 Annex A controls, and your live Statement of Applicability in one auditable operating workflow.
                  </p>
                </div>

                <figure className="space-y-1.5">
                  <div className="rounded-xl border border-[#f7d7b0] bg-[#f7d7b0]/20 overflow-hidden shadow-sm max-w-[660px] xl:max-w-[740px]">
                    <Image
                      src="/images/lp/iso27001-isms-dashboard-visual.png"
                      alt="Illustrative ISO/IEC 27001:2022 ISMS & Statement of Applicability Workspace showing 93 Annex A controls across four themes, asset risk-to-SoA traceability, and PDCA internal audit readiness"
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
                      Certification issued exclusively by an accredited external body
                    </span>
                  </figcaption>
                </figure>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#f7d7b0]">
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
                <IsoLeadForm />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Customer Trust & Platform Architecture */}
        <CustomerProofSection
          framework="ISO27001"
          containerClassName="max-w-none xl:px-12"
        />

        {/* 3. ISMS Operational Overview */}
        <IsoOverviewSection />

        {/* 4. Interactive 93-Control Annex A Explorer & Live SoA */}
        <IsoAnnexAExplorer />

        {/* 5. 5x5 Asset Risk-to-SoA Traceability & Crosswalk */}
        <IsoRiskToSoACrosswalkSection />

        {/* 6. Clauses 4-10 PDCA Cycle & Accredited Body Governance */}
        <IsoLifecycleAndAuditSection />

        {/* 7. Essential ISO 27001 FAQ */}
        <IsoFaq />

        {/* 8. Final Conversion Band */}
        <section
          aria-labelledby="iso-closing-heading"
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
                      <p className="text-xs text-stone-600 mt-1 leading-relaxed">{item.desc}</p>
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
                  id="iso-closing-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
                >
                  Ready to streamline your ISO 27001 ISMS in 20 minutes?
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
                  Review your Annex A scope, risk register workflows, and Statement of Applicability setup directly with our team.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2.5 w-full sm:w-auto shrink-0">
                <a
                  href="#lead-form"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#006c4d] hover:opacity-90 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#006c4d] focus:ring-offset-2"
                >
                  <span>Book a 20-Min Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-stone-700 font-mono">
                  Prefer email first?{" "}
                  <a
                    href="mailto:contact@omnigrc.co?subject=ISO%2027001%20Walkthrough%20Enquiry"
                    aria-label="Email OMNiGRC at contact@omnigrc.co regarding ISO 27001"
                    className="font-semibold text-[#b8451a] underline hover:text-[#b8451a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8451a] rounded"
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
