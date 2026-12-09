"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const GDPR_FAQS = [
  {
    q: "How does OMNiGRC support both EU GDPR and UK GDPR?",
    a: "Article 30 processing registers, lawful basis records, Article 28 DPA tracking, and Article 35 DPIA risk workflows accommodate both EU EEA and UK international transfer mechanisms in a single workspace.",
  },
  {
    q: "Can B2B SaaS Processors separate customer sub-processors from internal HR data?",
    a: "Yes. OMNiGRC supports distinct Article 30(1) Controller records for internal operations and Article 30(2) Processor records plus customer-facing sub-processor registers.",
  },
  {
    q: "Does OMNiGRC connect live DSAR consumer web portals or automate legal breach filings?",
    a: "No. OMNiGRC tracks DSAR SLAs, RoPA lineage, DPIA assessments, and incident timelines for your compliance team—qualified DPOs and legal counsel govern external filings and statutory determinations.",
  },
  {
    q: "Do GDPR technical safeguards reuse ISO 27001 or SOC 2 evidence?",
    a: "Yes. Article 32 encryption, access control, backup resilience, and vulnerability review cadences link directly to your shared ISO 27001, SOC 2, and India DPDP control catalog.",
  },
];

export const GdprFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="gdpr-faq-heading"
      className="w-full py-12 bg-white border-t border-stone-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            GDPR Readiness FAQ
          </div>
          <h2 id="gdpr-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            EU &amp; UK GDPR Operational Questions
          </h2>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {GDPR_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-stone-900">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-stone-600 transition-transform ${
                      isOpen ? "rotate-180 text-[#b8451a]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm text-stone-600 leading-relaxed pr-6">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
