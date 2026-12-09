"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const HIPAA_FAQS = [
  {
    q: "Does OMNiGRC grant an official HHS HIPAA certificate?",
    a: "No. Neither HHS nor OCR issues an official HIPAA certification. OMNiGRC organizes your Security Rule Risk Analysis (§164.308(a)(1)), BAA register, and safeguard evidence for enterprise buyer reviews and OCR readiness.",
  },
  {
    q: "How does OMNiGRC help Business Associate healthtech vendors versus clinics?",
    a: "B2B SaaS Business Associates use OMNiGRC to link §164.308–§164.312 controls directly to SOC 2 and ISO 27001 evidence, track customer BAAs and downstream sub-BAAs, and deliver structured hospital vendor due diligence.",
  },
  {
    q: "Does OMNiGRC integrate into our live EHR or store patient PHI records?",
    a: "No. OMNiGRC is a governance and evidence-reference workspace. It stores risk assessments, BAA status pointers, and periodic audit log review schedules—never patient clinical records.",
  },
  {
    q: "Can we reuse SOC 2 or ISO 27001 controls for HIPAA Technical Safeguards?",
    a: "Yes. Access control, MFA, transmission encryption, audit logging, and contingency recovery procedures cross-map seamlessly across HIPAA, SOC 2, and ISO 27001.",
  },
];

export const HipaaFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="hipaa-faq-heading"
      className="w-full py-12 bg-white border-t border-stone-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            HIPAA Readiness FAQ
          </div>
          <h2 id="hipaa-faq-heading" className="text-2xl sm:text-3xl font-extrabold text-stone-900">
            Healthcare Security Rule &amp; BAA Questions
          </h2>
        </div>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {HIPAA_FAQS.map((item, idx) => {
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
                      isOpen ? "rotate-180 text-[#006c4d]" : ""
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
