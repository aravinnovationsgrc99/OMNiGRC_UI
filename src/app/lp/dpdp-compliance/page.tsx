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
  Scale,
} from "lucide-react";
import { DpdpLandingHeader } from "@/components/lp/DpdpLandingHeader";
import { DpdpLeadForm } from "@/components/lp/DpdpLeadForm";
import { CustomerProofSection } from "@/components/lp/CustomerProofSection";
import {
  DpdpOverviewSection,
  DpdpDataLifecycleSection,
  DpdpConsentAndInventorySection,
  DpdpPrincipalRightsSection,
  DpdpProcessorGovernanceSection,
  DpdpBreachAndAccountabilitySection,
} from "@/components/lp/dpdp/DpdpVisualDiagrams";
import { DpdpFaq } from "@/components/lp/DpdpFaq";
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

const NEXT_STEPS = [
  {
    step: "01",
    title: "Outline Data & Vendors",
    desc: "Share your entity scope, Data Processor footprint, and target rollout timeline.",
    icon: Send,
  },
  {
    step: "02",
    title: "20-Min Live Walkthrough",
    desc: "Inspect notice versioning, Section 11–13 rights queues, and Section 8(5) controls.",
    icon: MonitorPlay,
  },
  {
    step: "03",
    title: "Scoped Implementation",
    desc: "Confirm deployment preferences alongside your legal & engineering leads.",
    icon: UserCheck,
  },
];

const HERO_PILLARS = [
  { label: "CONSENT & NOTICE", value: "Sections 5 & 6 Tracked" },
  { label: "DATA INVENTORY", value: "Stores & Purpose Ledger" },
  { label: "PRINCIPAL RIGHTS", value: "Sections 11–13 SLA" },
  { label: "LEGAL BOUNDARY", value: "Counsel Review Gate" },
];

export default function DpdpLandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans selection:bg-[#f7d7b0] selection:text-stone-950 transition-colors">
      <DpdpLandingHeader />

      <main className="flex-1 w-full">
        {/* 1. Hero — White & Peach Privacy Governance + Dashboard Visual + Demo Form */}
        <section
          aria-labelledby="dpdp-hero-heading"
          className="relative w-full bg-gradient-to-b from-[#f7d7b0]/25 via-white to-white dark:from-stone-950 dark:via-stone-950 dark:to-stone-950 border-b border-[#f7d7b0] dark:border-stone-800 overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-70 dark:opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 14%, rgba(247,215,176,0.45) 0%, transparent 45%), radial-gradient(circle at 86% 24%, rgba(46,147,111,0.1) 0%, transparent 40%)",
            }}
            aria-hidden="true"
          />

          <div className="relative max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-5 sm:py-6 lg:py-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0]">
                    <Scale className="w-3.5 h-3.5 text-[#f15e1c]" aria-hidden="true" />
                    <span>Digital Personal Data Protection Act 2023 Workspace</span>
                  </div>

                  <h1
                    id="dpdp-hero-heading"
                    className="text-3xl sm:text-4xl lg:text-[2.25rem] xl:text-[2.5rem] font-extrabold text-stone-900 dark:text-white tracking-tight leading-[1.12]"
                  >
                    Turn DPDP Privacy Governance Into a{" "}
                    <span className="text-[#f15e1c] dark:text-[#f7d7b0]">
                      Connected Operating Flow
                    </span>
                  </h1>

                  <p className="text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
                    Unify Section 5 itemized notices, Data Principal rights queues, Data Processor DPAs, and Section 8(6) breach readiness in one auditable workspace.
                  </p>
                </div>

                <figure className="space-y-1.5">
                  <div className="rounded-2xl border border-[#f7d7b0] dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-md max-w-[660px] xl:max-w-[740px]">
                    <Image
                      src="/images/lp/dpdp-privacy-governance-visual.png"
                      alt="Illustrative DPDP Act 2023 Privacy Governance topology connecting personal data sources, Fiduciary Consent and Safeguards hub, Data Principal Rights Section 11-13 requests, Processor oversight, and Section 8(6) breach escalation rail"
                      width={1600}
                      height={1000}
                      priority
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="w-full h-auto max-h-[385px] xl:max-h-[430px] object-contain block"
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-stone-700 dark:text-stone-300 px-1 max-w-[660px] xl:max-w-[740px]">
                    <span className="inline-flex items-center gap-1.5 text-[#b8451a] dark:text-[#f7d7b0] font-semibold">
                      <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Illustrative Visual Concept — Not a Live Product Capture
                    </span>
                    <span className="text-stone-600 dark:text-stone-400">
                      Fiduciary Lifecycle • Notice Registry • Rights &amp; Breach Rail
                    </span>
                  </figcaption>
                </figure>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#f7d7b0] dark:border-stone-800">
                  {HERO_PILLARS.map((pillar) => (
                    <div key={pillar.label}>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 block">
                        {pillar.label}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-stone-900 dark:text-white mt-0.5 block">
                        {pillar.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:sticky lg:top-20">
                <DpdpLeadForm />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Customer Trust & Platform Architecture */}
        <CustomerProofSection
          framework="DPDP"
          containerClassName="max-w-[1680px] xl:px-10"
        />

        {/* 3. DPDP Overview — Fiduciary Responsibilities */}
        <DpdpOverviewSection />

        {/* 4. Personal Data Lifecycle */}
        <DpdpDataLifecycleSection />

        {/* 5. Consent, Notice Management & Data Inventory */}
        <DpdpConsentAndInventorySection />

        {/* 6. Data Principal Rights (Sections 11-13) */}
        <DpdpPrincipalRightsSection />

        {/* 7. Processor Governance (Sections 8(1)-8(5)) */}
        <DpdpProcessorGovernanceSection />

        {/* 8. Breach Response & Organizational Accountability */}
        <DpdpBreachAndAccountabilitySection />

        {/* 9. Essential FAQ */}
        <DpdpFaq />

        {/* 10. Final CTA */}
        <section
          aria-labelledby="dpdp-closing-heading"
          className="w-full py-12 sm:py-16 border-t border-[#f7d7b0] dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-900/60"
        >
          <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#f7d7b0] dark:divide-stone-800 border-y border-[#f7d7b0] dark:border-stone-800">
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex items-start gap-3.5"
                  >
                    <Icon
                      className="w-5 h-5 text-[#b8451a] dark:text-[#f7d7b0] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[#006c4d] dark:text-[#ffec69] block">
                        Step {item.step}
                      </span>
                      <h3 className="text-sm font-bold text-stone-900 dark:text-white mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs text-stone-600 dark:text-stone-300 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Transparent Commercial Scoping</span>
                </span>
                <h2
                  id="dpdp-closing-heading"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight"
                >
                  Ready to review your DPDP scope in 20 minutes?
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-xl leading-relaxed">
                  Review your personal data inventory, processor DPAs, and onboarding schedule directly with our team.
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 w-full md:w-auto shrink-0">
                <a
                  href="#lead-form"
                  className="inline-flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#b8451a] hover:opacity-90 text-white font-bold text-xs sm:text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-[#b8451a] focus:ring-offset-2 transition-all"
                >
                  <span>Book a 20-Min Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <p className="text-[11px] text-stone-700 dark:text-stone-300 font-mono">
                  Prefer email first?{" "}
                  <a
                    href="mailto:contact@omnigrc.co?subject=DPDP%20Walkthrough%20Enquiry"
                    aria-label="Email OMNiGRC at contact@omnigrc.co regarding DPDP compliance"
                    className="font-semibold text-[#006c4d] dark:text-[#ffec69] underline hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] rounded"
                  >
                    contact@omnigrc.co
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 pt-6 pb-24 sm:pb-6">
        <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="text-[11px] text-stone-600 dark:text-stone-300 max-w-2xl leading-relaxed">
              <strong className="font-semibold text-stone-800 dark:text-stone-200">
                Notice:
              </strong>{" "}
              OMNiGRC is a governance, risk, and compliance software platform designed to assist organisations with internal workflows and documentation. It does not provide legal advice, statutory certification, or legal representation. Consult qualified legal counsel for DPDP statutory interpretations.
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 text-[11px] sm:text-xs text-stone-700 dark:text-stone-300">
              <Link href="/privacy-policy" className="hover:text-stone-900 dark:hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-stone-400 dark:text-stone-600" aria-hidden="true">•</span>
              <Link href="/terms-of-service" className="hover:text-stone-900 dark:hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span className="text-stone-400 dark:text-stone-600" aria-hidden="true">•</span>
              <Link href="/contact-us" className="hover:text-stone-900 dark:hover:text-white transition-colors">
                Contact
              </Link>
              <span className="text-stone-400 dark:text-stone-600" aria-hidden="true">•</span>
              <Image
                src="/images/Powered-By-AravInnovation.png"
                alt="Powered by Arav Innovations"
                width={115}
                height={30}
                loading="eager"
                className="h-6 w-auto object-contain"
              />
              <span className="text-stone-600 dark:text-stone-300">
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
