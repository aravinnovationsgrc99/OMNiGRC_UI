"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "How is pricing structured for ISO 27001 in OMNiGRC?",
    answer:
      "Pricing scales with your framework scope (ISO 27001 standalone or cross-mapped with SOC 2/DPDP) and deployment preference. Book a 20-minute walkthrough above for a transparent, tailored quote.",
  },
  {
    question: "How does OMNiGRC handle the Statement of Applicability (SoA)?",
    answer:
      "OMNiGRC maps all 93 ISO/IEC 27001:2022 Annex A controls across Organizational, People, Physical, and Technological themes so inclusion statuses, exclusion rationales, and policy links stay synchronized.",
  },
  {
    question: "Does OMNiGRC issue an ISO 27001 certificate?",
    answer:
      "No. OMNiGRC helps your team organize its Risk Register, SoA, and Clause 9 internal audit evidence. Official ISO/IEC 27001 certification audits are conducted exclusively by accredited third-party certification bodies.",
  },
  {
    question: "Can we reuse ISO 27001 controls for SOC 2, ISO 42001, or DPDP?",
    answer:
      "Yes. Using OMNiGRC's Map-Once architecture, approved security controls crosswalk cleanly to SOC 2, ISO 42001, GDPR, HIPAA, and India DPDP Act 2023 without duplicated spreadsheet work.",
  },
  {
    question: "What happens during the 20-minute walkthrough?",
    answer:
      "We review your target audit date, demonstrate live 5×5 risk treatment linking, inspect the 93-control SoA workflow, and outline onboarding milestones.",
  },
];

export const IsoFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="iso-faq-heading"
      className="py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Essential Answers
            </span>
            <h2
              id="iso-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              ISO 27001 Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Practical clarity on Statement of Applicability management, crosswalks, and accredited certification boundaries.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-200 border-y border-stone-200">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const buttonId = `iso-faq-btn-${index}`;
              const panelId = `iso-faq-panel-${index}`;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:text-[#006c4d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-stone-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#006c4d]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed pr-6"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
