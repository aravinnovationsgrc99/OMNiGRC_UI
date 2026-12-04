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
      "Pricing is scoped around your framework coverage, entity structure, and deployment preferences. Submit the form on this page to review scope and request a tailored proposal.",
  },
  {
    question: "How do I schedule a product demonstration?",
    answer:
      "Submit the demo form on this page with your work email and contact details. Our team reviews your enquiry and follows up to arrange a 20-minute walkthrough.",
  },
  {
    question: "What does onboarding cover?",
    answer:
      "Onboarding focuses on cataloging your asset inventory, setting up your third-party vendor register, and mapping baseline safeguards across your scope.",
  },
  {
    question: "Can we crosswalk DPDP controls with ISO 27001 or SOC 2?",
    answer:
      "Yes. You can map technical safeguards—such as access controls, encryption checks, and review cadences—across ISO 27001, SOC 2, and DPDP Section 8(5) with human approval.",
  },
  {
    question: "How does OMNiGRC organize notices, vendors, and incident records?",
    answer:
      "Teams organize versioned privacy notices, maintain a Data Processor register with DPA status, and track internal incident escalation tasks with structured evidence links.",
  },
  {
    question: "How are hosting regions and deployment models handled?",
    answer:
      "Hosting regions, deployment models, and access isolation details are confirmed directly with your security and engineering leads during scoping and onboarding.",
  },
  {
    question: "Does OMNiGRC guarantee DPDP Act 2023 statutory compliance?",
    answer:
      "No software platform can guarantee legal compliance or replace legal counsel. OMNiGRC organizes workflows, vendor records, and evidence; consult qualified counsel for legal advice.",
  },
];

export const DpdpFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full py-12 sm:py-16 border-t border-slate-200/80 dark:border-navy-700/80 bg-slate-50/50 dark:bg-[#0A111F]/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b83d00] dark:text-amber">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white tracking-tight mt-1">
            Common Questions on DPDP Compliance Software
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">
            Key questions regarding commercial proposals, walkthrough scheduling, workflows, and legal boundaries.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#16233F]/80 overflow-hidden transition-all shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-4 sm:p-4.5 text-left text-xs sm:text-sm font-bold text-navy-900 dark:text-white hover:text-[#006c4d] dark:hover:text-teal focus:outline-none focus-visible:ring-2 focus-visible:ring-[#006c4d] transition-colors"
                >
                  <span className="pr-4">{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#006c4d] dark:text-teal" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-4.5 sm:pb-4.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-navy-800 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
