import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ComplianceInteractiveHub } from "@/components/compliance/ComplianceInteractiveHub";
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Scale,
  FolderCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Enterprise Compliance Management Hub | OMNiGRC",
  description:
    "Explore OMNiGRC's connected compliance workflows across ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023, and HIPAA Security Rule.",
  alternates: {
    canonical: "https://www.omnigrc.co/compliance",
  },
  openGraph: {
    title: "Enterprise Compliance Management Hub | OMNiGRC",
    description:
      "Map controls once and maintain continuous audit readiness across security, AI governance, data privacy, and healthcare frameworks.",
    url: "https://www.omnigrc.co/compliance",
    siteName: "OMNiGRC",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const OPERATING_STAGES = [
  {
    step: "01",
    title: "Scope & Asset Catalog",
    detail: "Inventory systems, data flows, AI models, and third-party vendors into one structured scope boundary.",
    icon: Layers,
  },
  {
    step: "02",
    title: "Risk-Driven Control Mapping",
    detail: "Evaluate impact on a unified 5×5 matrix and crosswalk shared safeguards once across all six standards.",
    icon: Scale,
  },
  {
    step: "03",
    title: "Recurring Evidence Cadence",
    detail: "Schedule 30/60/90-day ownership reviews backed by clean external evidence pointers without duplicate work.",
    icon: FolderCheck,
  },
  {
    step: "04",
    title: "Human Ratification & Export",
    detail: "Capture named owner approvals and package read-only readiness records for CPAs, registrars, or counsel.",
    icon: Users,
  },
];

export default function ComplianceOverviewPage() {
  return (
    <div className="min-h-screen bg-white text-stone-900 selection:bg-[#f7d7b0] selection:text-stone-950 antialiased flex flex-col justify-between">
      <Header />

      <main className="flex-1 w-full pt-16 bg-white">
        {/* Hero Section — Balanced Editorial Positioning + Architectural Map-Once Visual */}
        <section
          aria-labelledby="compliance-hero-heading"
          className="w-full py-10 sm:py-12 border-b border-stone-200 bg-white"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#f7d7b0] font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Connected Enterprise Compliance
                </div>

                <h1
                  id="compliance-hero-heading"
                  className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.1] text-stone-900"
                >
                  One Control Architecture Across{" "}
                  <span className="text-[#b8451a]">Every Framework You Operate.</span>
                </h1>

                <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
                  Stop maintaining disconnected spreadsheets for ISO 27001, ISO 42001, SOC 2, GDPR, India&rsquo;s DPDP Act 2023, and HIPAA. OMNiGRC connects risk scoring, shared controls, and audit evidence into a single system of record.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#b8451a] hover:bg-[#9c3914] text-white font-bold text-sm shadow-sm transition-colors"
                  >
                    Request Live Demo
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/frameworks"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 hover:border-stone-500 text-stone-800 font-bold text-sm transition-colors"
                  >
                    Browse Technical Guides
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-stone-200 max-w-lg">
                  <div>
                    <span className="font-mono text-sm font-extrabold text-stone-900 block">
                      6 Standards
                    </span>
                    <span className="text-[11px] text-stone-600">Dedicated Workflows</span>
                  </div>
                  <div>
                    <span className="font-mono text-sm font-extrabold text-[#006c4d] block">
                      Map Once
                    </span>
                    <span className="text-[11px] text-stone-600">Shared Control Reuse</span>
                  </div>
                  <div>
                    <span className="font-mono text-sm font-extrabold text-[#b8451a] block">
                      Human Gate
                    </span>
                    <span className="text-[11px] text-stone-600">Owner Sign-Off Trail</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Purposeful Map-Once Architectural Constellation SVG */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-[#f7d7b0] bg-[#f7d7b0]/14 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#f7d7b0]">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-800">
                      Unified Crosswalk Topology
                    </span>
                    <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-[#f7d7b0] text-[#b8451a]">
                      Illustrative Visual Concept
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 640 340"
                    role="img"
                    aria-label="Diagram illustrating OMNiGRC central operational control core connected to ISO 27001, ISO 42001, SOC 2, GDPR, DPDP, and HIPAA"
                    className="w-full h-auto mt-3"
                  >
                    {/* Connecting lines from center node (320, 170) */}
                    <g stroke="#d6d3d1" strokeWidth="2" strokeDasharray="5 4">
                      <line x1="320" y1="170" x2="115" y2="62" />
                      <line x1="320" y1="170" x2="525" y2="62" />
                      <line x1="320" y1="170" x2="95" y2="170" />
                      <line x1="320" y1="170" x2="545" y2="170" />
                      <line x1="320" y1="170" x2="115" y2="278" />
                      <line x1="320" y1="170" x2="525" y2="278" />
                    </g>

                    {/* Active signal dots */}
                    <circle cx="215" cy="115" r="4" fill="#f15e1c" />
                    <circle cx="425" cy="115" r="4" fill="#fab60a" />
                    <circle cx="205" cy="170" r="4" fill="#2e936f" />
                    <circle cx="435" cy="170" r="4" fill="#2e936f" />
                    <circle cx="215" cy="225" r="4" fill="#f15e1c" />
                    <circle cx="425" cy="225" r="4" fill="#2e936f" />

                    {/* Outer Framework Nodes */}
                    <g fontFamily="Inter, system-ui, sans-serif">
                      {/* ISO 27001 */}
                      <rect x="20" y="30" width="180" height="62" rx="12" fill="#ffffff" stroke="#f7d7b0" strokeWidth="2" />
                      <text x="34" y="54" fontSize="11" fontWeight="700" fill="#b8451a">SECURITY · ISMS</text>
                      <text x="34" y="75" fontSize="15" fontWeight="800" fill="#1c1917">ISO/IEC 27001</text>

                      {/* ISO 42001 */}
                      <rect x="440" y="30" width="180" height="62" rx="12" fill="#ffffff" stroke="#fab60a" strokeWidth="2" />
                      <text x="454" y="54" fontSize="11" fontWeight="700" fill="#b8451a">AI · AIMS</text>
                      <text x="454" y="75" fontSize="15" fontWeight="800" fill="#1c1917">ISO/IEC 42001</text>

                      {/* SOC 2 */}
                      <rect x="12" y="139" width="172" height="62" rx="12" fill="#ffffff" stroke="#2e936f" strokeWidth="2" />
                      <text x="26" y="163" fontSize="11" fontWeight="700" fill="#006c4d">ASSURANCE · CPA</text>
                      <text x="26" y="184" fontSize="15" fontWeight="800" fill="#1c1917">SOC 2 Type II</text>

                      {/* GDPR */}
                      <rect x="456" y="139" width="172" height="62" rx="12" fill="#ffffff" stroke="#2e936f" strokeWidth="2" />
                      <text x="470" y="163" fontSize="11" fontWeight="700" fill="#006c4d">PRIVACY · EU / UK</text>
                      <text x="470" y="184" fontSize="15" fontWeight="800" fill="#1c1917">GDPR Art. 30–35</text>

                      {/* DPDP */}
                      <rect x="20" y="248" width="180" height="62" rx="12" fill="#ffffff" stroke="#f15e1c" strokeWidth="2" />
                      <text x="34" y="272" fontSize="11" fontWeight="700" fill="#b8451a">PRIVACY · INDIA</text>
                      <text x="34" y="293" fontSize="15" fontWeight="800" fill="#1c1917">DPDP Act 2023</text>

                      {/* HIPAA */}
                      <rect x="440" y="248" width="180" height="62" rx="12" fill="#ffffff" stroke="#2e936f" strokeWidth="2" />
                      <text x="454" y="272" fontSize="11" fontWeight="700" fill="#006c4d">HEALTHCARE · ePHI</text>
                      <text x="454" y="293" fontSize="15" fontWeight="800" fill="#1c1917">HIPAA Security</text>

                      {/* Central OMNiGRC Operational Control Baseline */}
                      <rect x="220" y="118" width="200" height="104" rx="16" fill="#ffffff" stroke="#f15e1c" strokeWidth="2.5" />
                      <rect x="220" y="118" width="200" height="24" rx="16" fill="#ffec69" />
                      <text x="320" y="134" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1c1917">OMNiGRC CONTROL CORE</text>
                      <text x="320" y="166" textAnchor="middle" fontSize="15" fontWeight="800" fill="#1c1917">Map Controls Once</text>
                      <text x="320" y="186" textAnchor="middle" fontSize="11" fontWeight="600" fill="#57534e">5×5 Risk · Evidence Pointers</text>
                      <text x="320" y="205" textAnchor="middle" fontSize="10" fontWeight="700" fill="#006c4d">Human Approval Enforced</text>
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 6-Framework Lens + Directory */}
        <ComplianceInteractiveHub />

        {/* 4-Stage Operating Rhythm */}
        <section
          aria-labelledby="compliance-rhythm-heading"
          className="w-full py-12 bg-[#ffec69]/12 border-b border-stone-200"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
            <div className="space-y-1 max-w-2xl">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                Operational Governance Cadence
              </span>
              <h2
                id="compliance-rhythm-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
              >
                Built for Real Compliance Teams, Not Check-the-Box Theater
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {OPERATING_STAGES.map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.step}
                    className="rounded-2xl bg-white border border-stone-200 p-5 space-y-3 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-extrabold text-[#b8451a]">
                        STAGE {stage.step}
                      </span>
                      <span className="w-8 h-8 rounded-lg bg-[#f7d7b0]/40 text-[#b8451a] flex items-center justify-center">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-extrabold text-stone-900">{stage.title}</h3>
                      <p className="text-xs text-stone-600 leading-relaxed">{stage.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Conversion CTA & Regulatory Accuracy Boundary */}
        <section
          aria-labelledby="compliance-final-cta"
          className="w-full py-12 bg-white"
        >
          <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#2e936f]/35 bg-[#2e936f]/6 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Audit Readiness Without Unverified Claims
                </div>
                <h2
                  id="compliance-final-cta"
                  className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
                >
                  See Multi-Framework Mapping Live with Your Own Scope
                </h2>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  Schedule a 20-minute architectural walkthrough across whichever security, privacy, AI, or healthcare frameworks apply to your business.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/demo"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#b8451a] hover:bg-[#9c3914] text-white font-bold text-sm shadow-sm transition-colors"
                >
                  Book Live Walkthrough
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-stone-300 hover:border-stone-500 text-stone-800 font-bold text-sm transition-colors"
                >
                  Contact Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
