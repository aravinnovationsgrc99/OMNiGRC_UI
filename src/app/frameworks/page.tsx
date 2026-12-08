import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FRAMEWORKS } from "@/lib/frameworks";
import { FrameworkHubInteractive } from "@/components/frameworks/FrameworkHubInteractive";
import { FrameworkEditorialDirectory } from "@/components/frameworks/FrameworkEditorialDirectory";
import { ArrowRight, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Documented Framework Support | OMNiGRC",
  description:
    "Map once and align across ISO 27001, SOC 2, ISO 42001, GDPR, DPDP Act 2023, and HIPAA Security Rule with OMNiGRC connected workflows.",
  openGraph: {
    title: "Documented Framework Support | OMNiGRC",
    description:
      "Unified governance architecture across global cybersecurity, data protection, and AI regulations.",
    url: "https://omnigrc.co/frameworks",
    siteName: "OMNiGRC",
    type: "website",
  },
};

export default function FrameworksHubPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 selection:bg-[#f7d7b0] selection:text-stone-950 antialiased flex flex-col justify-between">
      <Header />

      <main className="flex-1 w-full pt-16 bg-white dark:bg-stone-950">
        {/* HERO SECTION — Pure Approved Palette + Architectural Constellation */}
        <section
          aria-labelledby="frameworks-hub-hero"
          className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-10 lg:py-12 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#ffec69]">
                <Layers className="w-3.5 h-3.5 text-[#f15e1c]" aria-hidden="true" />
                <span>Unified Governance Architecture</span>
              </div>

              <h1
                id="frameworks-hub-hero"
                className="text-3xl sm:text-4xl lg:text-[2.65rem] text-stone-900 dark:text-white font-extrabold tracking-tight leading-[1.12]"
              >
                Map Once Across{" "}
                <span className="text-[#f15e1c] dark:text-[#f7d7b0]">
                  Global Compliance Standards.
                </span>
              </h1>

              <p className="max-w-2xl text-sm sm:text-base text-stone-600 dark:text-stone-300 font-medium leading-relaxed">
                Each supported standard in OMNiGRC connects back to a single operational control baseline. Explore distinct visual architectures across ISO 27001, ISO 42001, SOC 2, GDPR, DPDP Act 2023, and HIPAA.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-[#b8451a] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm"
                >
                  <span>Request Framework Walkthrough</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#framework-guides-list"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-stone-900 dark:text-white bg-[#f7d7b0]/40 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-700 hover:border-[#f15e1c] transition-colors text-xs sm:text-sm"
                >
                  <span>Explore All 6 Standards</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Hub SVG — Strict 6-Color Palette Only */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md rounded-2xl bg-[#f7d7b0]/20 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-800 p-4 sm:p-5">
                <svg
                  viewBox="0 0 420 260"
                  role="img"
                  aria-label="Diagram showing six regulatory standards linked into one central OMNiGRC operational control baseline"
                  className="w-full h-auto"
                >
                  <line x1="210" y1="130" x2="78" y2="48" stroke="#f15e1c" strokeWidth="1.75" />
                  <line x1="210" y1="130" x2="342" y2="48" stroke="#fab60a" strokeWidth="1.75" />
                  <line x1="210" y1="130" x2="54" y2="130" stroke="#2e936f" strokeWidth="1.75" />
                  <line x1="210" y1="130" x2="366" y2="130" stroke="#2e936f" strokeWidth="1.75" />
                  <line x1="210" y1="130" x2="78" y2="212" stroke="#f15e1c" strokeWidth="1.75" />
                  <line x1="210" y1="130" x2="342" y2="212" stroke="#2e936f" strokeWidth="1.75" />

                  <ellipse cx="210" cy="130" rx="158" ry="92" fill="none" stroke="#f7d7b0" strokeWidth="1.5" strokeDasharray="4 4" />

                  <circle cx="210" cy="130" r="46" fill="#ffffff" stroke="#f15e1c" strokeWidth="2.5" />
                  <circle cx="210" cy="130" r="38" fill="#f7d7b0" fillOpacity="0.25" stroke="#f7d7b0" strokeWidth="1" />
                  <text x="210" y="126" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800" fontFamily="monospace">
                    UNIFIED
                  </text>
                  <text x="210" y="141" textAnchor="middle" fill="#b8451a" fontSize="10" fontWeight="700" fontFamily="monospace">
                    CONTROL HUB
                  </text>

                  <rect x="20" y="26" width="116" height="40" rx="10" fill="#ffffff" stroke="#f15e1c" strokeWidth="1.75" />
                  <text x="78" y="43" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800">ISO 27001</text>
                  <text x="78" y="57" textAnchor="middle" fill="#b8451a" fontSize="9.5" fontFamily="monospace">93 Annex A</text>

                  <rect x="284" y="26" width="116" height="40" rx="10" fill="#ffec69" stroke="#fab60a" strokeWidth="1.75" />
                  <text x="342" y="43" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800">ISO 42001</text>
                  <text x="342" y="57" textAnchor="middle" fill="#1c1917" fontSize="9.5" fontFamily="monospace">AI Lifecycle</text>

                  <rect x="10" y="110" width="96" height="40" rx="10" fill="#ffffff" stroke="#2e936f" strokeWidth="1.75" />
                  <text x="58" y="127" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800">SOC 2</text>
                  <text x="58" y="141" textAnchor="middle" fill="#006c4d" fontSize="9.5" fontFamily="monospace">CC1–CC9</text>

                  <rect x="314" y="110" width="96" height="40" rx="10" fill="#ffffff" stroke="#2e936f" strokeWidth="1.75" />
                  <text x="362" y="127" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800">GDPR</text>
                  <text x="362" y="141" textAnchor="middle" fill="#006c4d" fontSize="9.5" fontFamily="monospace">Art. 30–35</text>

                  <rect x="20" y="194" width="116" height="40" rx="10" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.75" />
                  <text x="78" y="211" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800">DPDP Act</text>
                  <text x="78" y="225" textAnchor="middle" fill="#1c1917" fontSize="9.5" fontFamily="monospace">Sec 5–13 SLA</text>

                  <rect x="284" y="194" width="116" height="40" rx="10" fill="#ffffff" stroke="#2e936f" strokeWidth="1.75" />
                  <text x="342" y="211" textAnchor="middle" fill="#1c1917" fontSize="11" fontWeight="800">HIPAA Rule</text>
                  <text x="342" y="225" textAnchor="middle" fill="#006c4d" fontSize="9.5" fontFamily="monospace">§164.308–314</text>
                </svg>
              </div>
            </div>
          </div>
        </section>

        <FrameworkHubInteractive />

        <FrameworkEditorialDirectory />

        {/* COMPARISON MATRIX TABLE */}
        <section
          aria-labelledby="hub-matrix-heading"
          className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-14 border-b border-stone-200 dark:border-stone-800 bg-[#f7d7b0]/20 dark:bg-stone-900/40"
        >
          <div className="space-y-6">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
                Map-Once Taxonomy Summary
              </span>
              <h2
                id="hub-matrix-heading"
                className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
              >
                Framework Taxonomies at a Glance
              </h2>
            </div>

            <div className="overflow-x-auto bg-white dark:bg-stone-950 border-y border-stone-200 dark:border-stone-800">
              <table className="w-full min-w-[700px] text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-stone-300 dark:border-stone-700 font-mono text-[11px] uppercase tracking-wider text-stone-700 dark:text-stone-300">
                    <th className="py-3.5 pr-4 pl-2">Framework Standard</th>
                    <th className="py-3.5 px-4">Region / Scope</th>
                    <th className="py-3.5 px-4">Key Control Focus</th>
                    <th className="py-3.5 pl-4 pr-2">OMNiGRC Support Model</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {FRAMEWORKS.map((fw) => (
                    <tr key={fw.code} className="align-top">
                      <td className="py-4 pr-4 pl-2 font-bold font-mono text-[#b8451a] dark:text-[#f7d7b0]">
                        <Link href={`/frameworks/${fw.slug}`} className="hover:underline">
                          {fw.name}
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-stone-700 dark:text-stone-300">{fw.region}</td>
                      <td className="py-4 px-4 text-stone-900 dark:text-white font-medium">{fw.headerDesc}</td>
                      <td className="py-4 pl-4 pr-2 text-[#006c4d] dark:text-[#ffec69] font-semibold">
                        {fw.oneLiner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-14 bg-white dark:bg-stone-950">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#006c4d] dark:text-[#ffec69] block">
                Unified Multi-Framework Walkthrough
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                Map once and satisfy overlapping compliance standards.
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-2xl leading-relaxed">
                Schedule a 20-minute walkthrough to see how OMNiGRC streamlines framework crosswalks with mandatory human oversight.
              </p>
            </div>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-white bg-[#b8451a] hover:opacity-90 transition-opacity shadow-xs text-xs sm:text-sm shrink-0"
            >
              <span>Request Framework Walkthrough</span>
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
