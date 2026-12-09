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
  HeartPulse,
} from "lucide-react";
import { CampaignHeader } from "@/components/lp/CampaignHeader";
import { CustomerProofSection } from "@/components/lp/CustomerProofSection";
import { FrameworkLeadForm } from "@/components/lp/FrameworkLeadForm";
import {
  HipaaSafeguardLayerSection,
  HipaaBaaAndBoundariesSection,
} from "@/components/lp/hipaa/HipaaVisualDiagrams";
import { HipaaFaq } from "@/components/lp/hipaa/HipaaFaq";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";

export const metadata: Metadata = {
  title: "HIPAA Security Rule Readiness & BAA Governance Software",
  description:
    "Organize HIPAA §164.308 Administrative, §164.310 Physical, and §164.312 Technical Safeguards, §164.308(a)(1) Risk Analyses, and §164.314 BAA tracking in OMNiGRC.",
  alternates: {
    canonical: "https://www.omnigrc.co/lp/hipaa",
  },
  openGraph: {
    title: "HIPAA Security Rule Readiness & BAA Governance | OMNiGRC",
    description:
      "Demonstrate continuous ePHI safeguard readiness across Covered Entities and Business Associates with SOC 2 & ISO 27001 control reuse.",
    url: "https://www.omnigrc.co/lp/hipaa",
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
    title: "Confirm Entity Role",
    desc: "Share whether you operate as a Covered Entity, Business Associate, or B2B healthtech SaaS.",
    icon: Send,
  },
  {
    step: "02",
    title: "Live Safeguards Demo",
    desc: "Inspect §164.308 Risk Analysis templates, §164.312 cadences, and §164.314 BAA tracking.",
    icon: MonitorPlay,
  },
  {
    step: "03",
    title: "Cross-Mapped Readiness",
    desc: "Unify HIPAA security reviews directly with SOC 2 Type II and ISO 27001.",
    icon: UserCheck,
  },
];

export default function HipaaLandingPage() {
  return (
    <div className="min-h-screen bg-white text-stone-900 pb-20 lg:pb-0">
      <CampaignHeader
        frameworkName="HIPAA"
        badgeText="ePHI Security & BAA Governance"
        formId="lead-form"
        containerClassName="max-w-none xl:px-12"
      />

      <main>
        {/* Hero Band — White + Green + Light Yellow Clinical Defense Theme */}
        <section
          aria-labelledby="hipaa-hero-heading"
          className="w-full pt-5 pb-10 sm:pt-7 sm:pb-12 bg-white border-b border-[#2e936f]/30"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
              {/* Left Column: Clinical ePHI Safeguards + Illustrative Visual */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#2e936f]/12 border border-[#2e936f]/35 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d]">
                    <HeartPulse className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
                    45 CFR Parts 160 &amp; 164
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-900 px-2.5 py-1 rounded-full bg-[#ffec69]/65 border border-[#fab60a]">
                    Risk Analysis &amp; BAA Ready
                  </span>
                </div>

                <div className="space-y-2">
                  <h1
                    id="hipaa-hero-heading"
                    className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.08] text-stone-900"
                  >
                    Structured HIPAA Safeguards &amp;{" "}
                    <span className="text-[#006c4d]">Risk Analysis Readiness.</span>
                  </h1>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl">
                    Maintain continuous readiness across §164.308 Administrative, §164.310 Physical, and §164.312 Technical Safeguards, track Business Associate Agreements (§164.314), and cross-map controls to SOC 2.
                  </p>
                </div>

                {/* Illustrative Visual Concept */}
                <figure className="space-y-1.5">
                  <div className="rounded-2xl overflow-hidden border border-[#2e936f]/40 shadow-sm bg-white max-w-[616px] xl:max-w-[688px]">
                    <Image
                      src="/images/lp/hipaa-ephi-safeguards-visual.png"
                      alt="Illustrative HIPAA Security Rule ePHI safeguards visual concept showing Administrative, Physical, and Technical defense layers alongside BAA register tracking"
                      width={1600}
                      height={1000}
                      priority
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption className="flex items-center gap-1.5 text-[11px] font-mono text-stone-500 max-w-[616px] xl:max-w-[688px]">
                    <Info className="w-3.5 h-3.5 text-[#006c4d] shrink-0" aria-hidden="true" />
                    Illustrative visual concept representing HIPAA §164.308–314 governance workflows—not an actual live software screenshot.
                  </figcaption>
                </figure>

                {/* Safeguard Signals Strip */}
                <div className="grid grid-cols-3 gap-3 max-w-2xl pt-2 border-t border-[#2e936f]/25">
                  <div className="border-l-2 border-[#2e936f] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      §164.308(a)(1)
                    </span>
                    <span className="text-[11px] text-stone-600">Periodic Risk Analysis</span>
                  </div>
                  <div className="border-l-2 border-[#fab60a] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      §164.310–312
                    </span>
                    <span className="text-[11px] text-stone-600">ePHI Defense Layers</span>
                  </div>
                  <div className="border-l-2 border-[#f15e1c] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      §164.314 BAAs
                    </span>
                    <span className="text-[11px] text-stone-600">Vendor Agreement Register</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Lead Form */}
              <div className="lg:col-span-5 lg:sticky lg:top-20">
                <FrameworkLeadForm
                  sourcePage="/lp/hipaa"
                  fieldIdPrefix="hipaa"
                  accentTone="green"
                  eyebrow="Live Healthcare Security Walkthrough"
                  badgeText="HIPAA Security"
                  title="Schedule Your HIPAA Readiness Demo"
                  subtitle="Inspect §164.308 Risk Analysis workflows, §164.312 log review cadences, and BAA registers."
                  ctaLabel="Book HIPAA Walkthrough"
                  emailPlaceholder="compliance@healthtech.io"
                  companyPlaceholder="CareGrid Health Systems"
                  trustNote="Zero patient PHI stored · SOC 2 crosswalk"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Customer Proof / Platform Architecture */}
        <CustomerProofSection
          framework="HIPAA"
          containerClassName="max-w-none xl:px-12"
        />

        {/* Section 2: Interactive 3-Layer Safeguard Architecture */}
        <HipaaSafeguardLayerSection />

        {/* Section 3: Covered Entity vs Business Associate Matrix & Boundaries */}
        <HipaaBaaAndBoundariesSection />

        {/* Section 4: FAQ */}
        <HipaaFaq />

        {/* Section 5: Final Conversion Band */}
        <section
          aria-labelledby="hipaa-final-cta"
          className="w-full py-12 bg-[#2e936f]/8 border-t border-[#2e936f]/25"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                  Enterprise Healthtech &amp; Provider Readiness
                </span>
                <h2
                  id="hipaa-final-cta"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
                >
                  Prove Continuous ePHI Safeguards to Hospital Buyers
                </h2>
                <p className="text-sm text-stone-700 max-w-2xl">
                  Replace fragmented spreadsheets with periodic §164.308(a)(1) risk analysis trails, recurring §164.312(b) activity reviews, and clear BAA registers.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                <a
                  href="#lead-form"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#006c4d] hover:bg-[#00553c] text-white font-bold text-sm shadow-sm transition-colors"
                >
                  Request HIPAA Walkthrough
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/frameworks/hipaa"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 hover:border-[#006c4d] text-stone-800 font-bold text-sm transition-colors"
                >
                  Read HIPAA Reference Guide
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[#2e936f]/20">
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-[#2e936f]/25">
                    <span className="w-8 h-8 rounded-lg bg-[#2e936f]/12 text-[#006c4d] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-0.5">
                      <span className="font-mono text-[10px] font-bold text-[#006c4d] uppercase block">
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
              HHS/OCR does not issue official HIPAA certifications. OMNiGRC organizes HIPAA Security Rule readiness and BAA reference tracking without storing patient EHR data.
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

      <MobileStickyCta formId="lead-form" label="Book HIPAA Demo" />
    </div>
  );
}
