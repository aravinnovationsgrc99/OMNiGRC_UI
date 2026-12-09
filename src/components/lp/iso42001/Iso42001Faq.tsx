"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const ISO42001_FAQS = [
  {
    q: "Who needs ISO/IEC 42001 certification or readiness?",
    a: "Organizations building, integrating, or operating AI systems in enterprise products or high-trust workflows—including SaaS AI vendors, fintech underwriters, and regulated enterprises responding to customer AI procurement questionnaires.",
  },
  {
    q: "Does OMNiGRC reuse controls we already built for ISO 27001 or GDPR?",
    a: "Yes. Both standards share Clauses 4–10 management system disciplines plus overlapping access control, logging, vendor risk, and privacy lineage objectives so your team maps shared controls once.",
  },
  {
    q: "Does OMNiGRC inspect live machine learning weights or train on customer prompts?",
    a: "No. OMNiGRC is a governance and risk workspace—not an ML model scanner. Any advisory mapping suggestions preserve strict tenant isolation and require human compliance owner ratification.",
  },
  {
    q: "Does using OMNiGRC grant ISO/IEC 42001 certification?",
    a: "No software issues accredited certification. Your team prepares impact records, Statement of Applicability rationale, and Annex A evidence in OMNiGRC for examination by an accredited external registrar.",
  },
];

export const Iso42001Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="iso42001-faq-heading"
      className="w-full py-12 bg-white border-t border-stone-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            ISO 42001 FAQ
          </div>
          <h2 id="iso42001-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            Common AI Governance Questions
          </h2>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {ISO42001_FAQS.map((item, idx) => {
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
