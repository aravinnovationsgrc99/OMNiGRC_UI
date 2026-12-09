import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Globe,
  ArrowRight,
  Info,
  Send,
  MonitorPlay,
  UserCheck,
  ShieldCheck,
} from "lucide-react";
import { CampaignHeader } from "@/components/lp/CampaignHeader";
import { CustomerProofSection } from "@/components/lp/CustomerProofSection";
import { FrameworkLeadForm } from "@/components/lp/FrameworkLeadForm";
import {
  GdprRoleSwitcherSection,
  GdprDpiaAndBreachSection,
} from "@/components/lp/gdpr/GdprVisualDiagrams";
import { GdprFaq } from "@/components/lp/gdpr/GdprFaq";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";

export const metadata: Metadata = {
  title: "EU & UK GDPR Compliance & RoPA Governance Software",
  description:
    "Manage GDPR Article 30 Records of Processing Activities (RoPA), Article 28 processor DPAs, Article 35 DPIAs, and Article 32 safeguards in one unified workspace.",
  alternates: {
    canonical: "https://www.omnigrc.co/lp/gdpr",
  },
  openGraph: {
    title: "EU & UK GDPR Compliance & RoPA Governance | OMNiGRC",
    description:
      "Connect Controller and Processor RoPA inventories, transfer assessments, and technical safeguards across GDPR, DPDP, and ISO 27001.",
    url: "https://www.omnigrc.co/lp/gdpr",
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
    title: "Select Entity Footprint",
    desc: "Share EU/UK Controller, B2B Processor, or cross-border SCC operational scope.",
    icon: Send,
  },
  {
    step: "02",
    title: "Live RoPA & DPIA Demo",
    desc: "Walk through Article 30 registers, sub-processor DPAs, and Article 32 crosswalks.",
    icon: MonitorPlay,
  },
  {
    step: "03",
    title: "Counsel-Ready Rollout",
    desc: "Deploy privacy workflows designed to support your DPO and legal counsel.",
    icon: UserCheck,
  },
];

export default function GdprLandingPage() {
  return (
    <div className="min-h-screen bg-white text-stone-900 pb-20 lg:pb-0">
      <CampaignHeader
        frameworkName="GDPR"
        badgeText="EU & UK Privacy Governance"
        formId="lead-form"
        containerClassName="max-w-none xl:px-12"
      />

      <main>
        {/* Hero Band — Warm White + Soft Peach + Subtle Green */}
        <section
          aria-labelledby="gdpr-hero-heading"
          className="w-full pt-5 pb-10 sm:pt-7 sm:pb-12 bg-white border-b border-[#f7d7b0]"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
              {/* Left Column: Editorial Headline + Illustrative GDPR Visual */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f7d7b0]/45 border border-[#f7d7b0] font-mono text-[11px] font-bold uppercase tracking-wider text-stone-900">
                    <Globe className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
                    EU GDPR &amp; UK GDPR
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] px-2.5 py-1 rounded-full bg-[#2e936f]/10 border border-[#2e936f]/30">
                    Articles 6–35 + 44–49
                  </span>
                </div>

                <div className="space-y-2">
                  <h1
                    id="gdpr-hero-heading"
                    className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.08] text-stone-900"
                  >
                    Privacy Governance Across{" "}
                    <span className="text-[#006c4d]">RoPA, DPIAs &amp; Sub-Processors.</span>
                  </h1>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl">
                    Unify Article 30 Records of Processing, lawful basis justifications, international SCCs, and Article 32 security evidence—linked cleanly to ISO 27001 and DPDP.
                  </p>
                </div>

                {/* Illustrative Visual Concept */}
                <figure className="space-y-1.5">
                  <div className="rounded-2xl overflow-hidden border border-[#f7d7b0] shadow-sm bg-white max-w-[616px] xl:max-w-[688px]">
                    <Image
                      src="/images/lp/gdpr-privacy-governance-visual.png"
                      alt="Illustrative GDPR privacy governance visual concept displaying Article 30 Records of Processing, Article 32 technical safeguards, and Article 33/35 escalation boundaries"
                      width={1600}
                      height={1000}
                      priority
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption className="flex items-center gap-1.5 text-[11px] font-mono text-stone-500 max-w-[616px] xl:max-w-[688px]">
                    <Info className="w-3.5 h-3.5 text-[#006c4d] shrink-0" aria-hidden="true" />
                    Illustrative visual concept representing GDPR Article 30–35 governance workflows—not an actual live software screenshot.
                  </figcaption>
                </figure>

                {/* Editorial Key Metric Dividers */}
                <div className="grid grid-cols-3 gap-3 max-w-2xl pt-2 border-t border-[#f7d7b0]">
                  <div className="border-l-2 border-[#f15e1c] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      Art. 30 RoPA
                    </span>
                    <span className="text-[11px] text-stone-600">Controller &amp; Processor</span>
                  </div>
                  <div className="border-l-2 border-[#2e936f] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      Art. 35 DPIA
                    </span>
                    <span className="text-[11px] text-stone-600">High-Risk Escalation</span>
                  </div>
                  <div className="border-l-2 border-[#fab60a] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      Art. 33 Gate
                    </span>
                    <span className="text-[11px] text-stone-600">72-Hr Counsel Ready</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Lead Form */}
              <div className="lg:col-span-5 lg:sticky lg:top-20">
                <FrameworkLeadForm
                  sourcePage="/lp/gdpr"
                  fieldIdPrefix="gdpr"
                  accentTone="peach"
                  eyebrow="Live Privacy Readiness Walkthrough"
                  badgeText="EU / UK GDPR"
                  title="Schedule Your GDPR Walkthrough"
                  subtitle="Inspect Controller/Processor RoPA templates, Art. 28 vendor tracking, and Art. 32 crosswalks."
                  ctaLabel="Book GDPR Demo"
                  emailPlaceholder="privacy@yourcompany.com"
                  companyPlaceholder="Nordic SaaS GmbH"
                  trustNote="Controller & Processor ready · ISO/DPDP crosswalk"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Customer Proof / Platform Architecture */}
        <CustomerProofSection
          framework="GDPR"
          containerClassName="max-w-none xl:px-12"
        />

        {/* Section 2: Controller vs. Processor Interactive Accountability Split */}
        <GdprRoleSwitcherSection />

        {/* Section 3: Interactive Art. 35 DPIA Simulator + Art. 33 Counsel Gate */}
        <GdprDpiaAndBreachSection />

        {/* Section 4: FAQ */}
        <GdprFaq />

        {/* Section 5: Final CTA Band */}
        <section
          aria-labelledby="gdpr-final-cta"
          className="w-full py-12 bg-[#f7d7b0]/22 border-t border-[#f7d7b0]"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                  Enterprise EU &amp; UK Privacy Operations
                </span>
                <h2
                  id="gdpr-final-cta"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
                >
                  Keep Your Article 30 Ledger Living—Not Buried in Spreadsheets
                </h2>
                <p className="text-sm text-stone-700 max-w-2xl">
                  See how OMNiGRC links RoPA, sub-processor DPAs, DPIAs, and technical security controls in a single walkthrough.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                <a
                  href="#lead-form"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#b8451a] hover:bg-[#9c3914] text-white font-bold text-sm shadow-sm transition-colors"
                >
                  Request GDPR Walkthrough
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/frameworks/gdpr"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 hover:border-[#006c4d] text-stone-800 font-bold text-sm transition-colors"
                >
                  Read GDPR Reference Guide
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[#f7d7b0]">
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-[#f7d7b0]">
                    <span className="w-8 h-8 rounded-lg bg-[#f7d7b0]/45 text-[#b8451a] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-0.5">
                      <span className="font-mono text-[10px] font-bold text-[#b8451a] uppercase block">
                        Step {item.step}
                      </span>
                      <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
                      <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#006c4d] shrink-0" aria-hidden="true" />
            <span>
              OMNiGRC provides GDPR governance and audit-readiness software; final legal interpretations and supervisory filings remain gated by qualified DPOs and legal counsel.
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0 font-semibold">
            <Link href="/compliance" className="hover:text-stone-900 underline">
              Compliance Hub
            </Link>
            <Link href="/privacy-policy" className="hover:text-stone-900 underline">
              Privacy
            </Link>
            <Link href="/contact-us" className="hover:text-stone-900 underline">
              Contact
            </Link>
          </div>
        </div>
      </footer>

      <MobileStickyCta formId="lead-form" label="Book GDPR Demo" />
    </div>
  );
}
