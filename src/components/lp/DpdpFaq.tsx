"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How is pricing structured for OMNiGRC's DPDP software?",
    answer:
      "Pricing is scoped around your framework coverage, legal entity structure, and deployment model. Request a 20-minute walkthrough using the form above for a tailored commercial proposal.",
  },
  {
    question: "Can we crosswalk DPDP safeguards with ISO 27001 or SOC 2?",
    answer:
      "Yes. Access controls, encryption baselines, and recurring security checks can be mapped once and shared across ISO 27001, SOC 2, and DPDP Section 8(5) with owner sign-off.",
  },
  {
    question: "What does initial onboarding cover?",
    answer:
      "Onboarding establishes your personal data inventory, third-party Data Processor register, and baseline Section 8(5) technical safeguard schedules.",
  },
  {
    question: "How are hosting regions and deployment preferences handled?",
    answer:
      "Hosting regions, access boundaries, and deployment preferences are reviewed directly with your security and engineering teams during scoping.",
  },
  {
    question: "Does OMNiGRC guarantee DPDP Act 2023 statutory compliance?",
    answer:
      "No software platform can provide legal advice or guarantee statutory compliance. OMNiGRC organizes privacy workflows and evidence while legal counsel advises on statutory interpretations.",
  },
];

export const DpdpFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="dpdp-faq-heading"
      className="w-full py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b83d00] dark:text-[#f7d7b0] block">
              Essential Answers
            </span>
            <h2
              id="dpdp-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight"
            >
              DPDP Compliance FAQ
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
              Practical answers covering scoping, multi-framework crosswalks, hosting regions, and statutory boundaries.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:text-[#006c4d] dark:hover:text-[#ffec69] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-stone-900 dark:text-white pr-4">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#006c4d] dark:text-[#ffec69]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed pr-6">
                      {item.answer}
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
