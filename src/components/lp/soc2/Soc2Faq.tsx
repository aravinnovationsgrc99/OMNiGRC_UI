"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "Does OMNiGRC issue SOC 2 reports directly?",
    a: "No. Under AICPA standards, official SOC 2 Type I and Type II reports can only be issued by an independent, licensed CPA firm. OMNiGRC organizes your policies, recurring checks, and auditor workpapers.",
  },
  {
    q: "How does OMNiGRC support 6- or 12-month Type II windows?",
    a: "Compliance owners receive automated 30/60/90-day review prompts for access checks, CVE remediation, and backup drills, maintaining a continuous evidence timeline.",
  },
  {
    q: "How is SOC 2 evidence organized and referenced?",
    a: "OMNiGRC indexes external document URLs, PR approvals, and owner sign-off timestamps against Common Criteria instead of accumulating unlabelled screenshot folders.",
  },
  {
    q: "Can SOC 2 controls crosswalk to ISO 27001, HIPAA, or DPDP?",
    a: "Yes. Map a single operational control once and share it across ISO 27001:2022, HIPAA, GDPR, and India DPDP Act 2023—with mandatory human review before saving.",
  },
  {
    q: "Which Trust Services Categories are included?",
    a: "Mandatory Security (CC1–CC9) plus optional scoping for Availability, Processing Integrity, Confidentiality, and Privacy aligned to your enterprise customer requests.",
  },
];

export const Soc2Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="soc2-faq-heading"
      className="py-12 sm:py-16 bg-white border-b border-stone-200"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] block">
              Essential Answers
            </span>
            <h2
              id="soc2-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              SOC 2 Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Practical clarity on observation periods, evidence referencing, and CPA independence.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-stone-200 border-y border-stone-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:text-[#b8451a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b8451a] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-stone-900">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#b8451a]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed pr-6">
                      {faq.a}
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
