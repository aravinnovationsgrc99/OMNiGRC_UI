import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Cpu,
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
  Iso42001LifecycleStrip,
  Iso42001GovernanceWorkbench,
} from "@/components/lp/iso42001/Iso42001VisualDiagrams";
import { Iso42001Faq } from "@/components/lp/iso42001/Iso42001Faq";
import { MobileStickyCta } from "@/components/lp/MobileStickyCta";

export const metadata: Metadata = {
  title: "ISO/IEC 42001:2023 AI Governance & AIMS Readiness Software",
  description:
    "Operationalize ISO/IEC 42001:2023 AI Management System (AIMS) readiness, Annex A impact assessments, model asset registries, and human ratification gates in OMNiGRC.",
  alternates: {
    canonical: "https://www.omnigrc.co/lp/iso-42001",
  },
  openGraph: {
    title: "ISO/IEC 42001:2023 AI Governance & AIMS Readiness | OMNiGRC",
    description:
      "Catalog AI systems, evaluate algorithmic impact and data lineage under Annex A, and unify AI governance with ISO 27001 and GDPR.",
    url: "https://www.omnigrc.co/lp/iso-42001",
    siteName: "OMNiGRC",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
  },
};

const WALKTHROUGH_STEPS = [
  {
    step: "01",
    title: "Define AI System Scope",
    desc: "Identify internal copilots, third-party LLM APIs, and production inference models.",
    icon: Send,
  },
  {
    step: "02",
    title: "20-Min Live AIMS Demo",
    desc: "Inspect Clause 6 risk scoring, Annex A.5 impact templates, and human approval trails.",
    icon: MonitorPlay,
  },
  {
    step: "03",
    title: "Unified Rollout Plan",
    desc: "Map shared ISO 27001 and GDPR controls without duplicate audit tracking.",
    icon: UserCheck,
  },
];

export default function Iso42001LandingPage() {
  return (
    <div className="min-h-screen bg-white text-stone-900 pb-20 lg:pb-0">
      <CampaignHeader
        frameworkName="ISO/IEC 42001"
        badgeText="AIMS AI Governance"
        formId="lead-form"
        containerClassName="max-w-none xl:px-12"
      />

      <main>
        {/* Hero Band — White + Light Yellow + Golden Yellow */}
        <section
          aria-labelledby="iso42001-hero-heading"
          className="w-full pt-5 pb-10 sm:pt-7 sm:pb-12 bg-white border-b border-[#fab60a]/35"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
              {/* Left Column: Positioning + Illustrative AIMS Concept Visual */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffec69]/55 border border-[#fab60a] font-mono text-[11px] font-bold uppercase tracking-wider text-stone-900">
                    <Cpu className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
                    ISO/IEC 42001:2023 AIMS
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] px-2.5 py-1 rounded-full bg-[#2e936f]/10 border border-[#2e936f]/30">
                    ISO 27001 Crosswalk Ready
                  </span>
                </div>

                <div className="space-y-2">
                  <h1
                    id="iso42001-hero-heading"
                    className="text-3xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.08] text-stone-900"
                  >
                    AI Governance That Proves{" "}
                    <span className="text-[#b8451a]">Human Oversight &amp; Control.</span>
                  </h1>
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-2xl">
                    Structure your AI Management System across Clauses 4–10 and Annex A. Catalog models, run 5×5 impact assessments, and capture owner ratification without spreadsheet sprawl.
                  </p>
                </div>

                {/* Illustrative Visual Asset */}
                <figure className="space-y-1.5">
                  <div className="rounded-2xl overflow-hidden border border-[#fab60a]/55 shadow-sm bg-white max-w-[616px] xl:max-w-[688px]">
                    <Image
                      src="/images/lp/iso42001-aims-dashboard-visual.png"
                      alt="Illustrative ISO/IEC 42001 AIMS governance visual concept displaying registered AI systems, Annex A impact evaluations, and Clause 9 human oversight gates"
                      width={1600}
                      height={1000}
                      priority
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="w-full h-auto block"
                    />
                  </div>
                  <figcaption className="flex items-center gap-1.5 text-[11px] font-mono text-stone-500 max-w-[616px] xl:max-w-[688px]">
                    <Info className="w-3.5 h-3.5 text-[#b8451a] shrink-0" aria-hidden="true" />
                    Illustrative visual concept representing ISO/IEC 42001 AIMS architecture—not an actual live software screenshot.
                  </figcaption>
                </figure>

                {/* Key Signal Metrics Strip */}
                <div className="grid grid-cols-3 gap-3 max-w-2xl pt-2 border-t border-[#fab60a]/35">
                  <div className="border-l-2 border-[#fab60a] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      Clauses 4–10
                    </span>
                    <span className="text-[11px] text-stone-600">Management System</span>
                  </div>
                  <div className="border-l-2 border-[#f15e1c] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      Annex A.2–A.10
                    </span>
                    <span className="text-[11px] text-stone-600">Impact &amp; Data Lineage</span>
                  </div>
                  <div className="border-l-2 border-[#2e936f] pl-3">
                    <span className="font-mono text-xs font-extrabold text-stone-900 block">
                      Human Gate
                    </span>
                    <span className="text-[11px] text-stone-600">Owner Sign-Off Trail</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Lead Form */}
              <div className="lg:col-span-5 lg:sticky lg:top-20">
                <FrameworkLeadForm
                  sourcePage="/lp/iso-42001"
                  fieldIdPrefix="iso42001"
                  accentTone="yellow"
                  eyebrow="Live AIMS Architecture Walkthrough"
                  badgeText="ISO 42001"
                  title="Schedule Your AI Governance Demo"
                  subtitle="Review Annex A impact templates, model registry scoping, and ISO 27001 control reuse."
                  ctaLabel="Book ISO 42001 Walkthrough"
                  emailPlaceholder="security@yourcompany.com"
                  companyPlaceholder="Apex AI Labs"
                  trustNote="Accredited audit prep · Zero cross-tenant training"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Customer Proof / Platform Architecture Band */}
        <CustomerProofSection
          framework="ISO42001"
          containerClassName="max-w-none xl:px-12"
        />

        {/* Section 2: 4-Stage AIMS Lifecycle Band */}
        <Iso42001LifecycleStrip />

        {/* Section 3: Interactive AI Use Case Explorer + Annex A Pillars */}
        <Iso42001GovernanceWorkbench />

        {/* Section 4: FAQ */}
        <Iso42001Faq />

        {/* Section 5: Final Conversion Strip */}
        <section
          aria-labelledby="iso42001-final-cta"
          className="w-full py-12 bg-[#ffec69]/25 border-t border-[#fab60a]/55"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
                  Ready for Enterprise AI Due Diligence
                </span>
                <h2
                  id="iso42001-final-cta"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
                >
                  Operationalize ISO/IEC 42001 Without Slowing Engineering
                </h2>
                <p className="text-sm text-stone-700 max-w-2xl">
                  Bring AI asset scoping, Annex A.5 impact assessments, and ISO 27001 security controls into one human-governed system.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                <a
                  href="#lead-form"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#b8451a] hover:bg-[#9c3914] text-white font-bold text-sm shadow-sm transition-colors"
                >
                  Request AIMS Walkthrough
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/frameworks/iso-42001"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 hover:border-[#b8451a] text-stone-800 font-bold text-sm transition-colors"
                >
                  Read ISO 42001 Guide
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-[#fab60a]/45">
              {WALKTHROUGH_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.step} className="flex items-start gap-3 bg-white/80 rounded-xl p-4 border border-[#fab60a]/45">
                    <span className="w-8 h-8 rounded-lg bg-[#ffec69]/55 text-[#b8451a] flex items-center justify-center shrink-0">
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
              OMNiGRC provides ISO/IEC 42001:2023 AIMS readiness workflows; accredited certification is issued solely by independent external registrars.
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

      <MobileStickyCta formId="lead-form" label="Book ISO 42001 Demo" />
    </div>
  );
}
