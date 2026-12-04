"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "Does OMNiGRC issue SOC 2 reports directly?",
    a: "No. Under AICPA standards, official SOC 2 Type I and Type II reports can only be issued by an independent, licensed CPA firm. OMNiGRC helps your team map policies, run recurring control checks, and organize auditor workpapers.",
  },
  {
    q: "How does OMNiGRC support a 6-month or 12-month Type II window?",
    a: "Type II audits test how controls operate over time. OMNiGRC's Compliance Board organizes 30/60/90-day review cadences by control owner so access reviews, vulnerability checks, and backup drills stay documented.",
  },
  {
    q: "How does OMNiGRC organize SOC 2 evidence?",
    a: "OMNiGRC maintains a structured evidence index linking controls and review schedules to external document pointers, timestamps, and approval records. Exact storage scope is covered during your demo.",
  },
  {
    q: "Can SOC 2 controls crosswalk to ISO 27001 or HIPAA?",
    a: "Yes. Controls mapped to SOC 2 Common Criteria (such as CC6.1, CC7.2, or CC8.1) can crosswalk to ISO 27001:2022, HIPAA, GDPR, and DPDP, with Advisory AI suggestions reviewed and approved by your team.",
  },
  {
    q: "What Trust Services Criteria are supported?",
    a: "OMNiGRC covers Security across AICPA Common Criteria (CC1–CC9) and supports scoping additional Trust Services Categories: Availability, Confidentiality, Processing Integrity, and Privacy.",
  },
];

export const Soc2Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-stone-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/50 text-xs font-semibold text-[#b83d00] mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            Common Questions About SOC 2 Compliance
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-2">
            Clear, honest answers about the audit process, CPA relationships, and OMNiGRC software.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ce4700] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-stone-900">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#ce4700]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Auditor Accreditation Disclaimer */}
        <div className="mt-8 p-4 rounded-xl bg-stone-50 border border-stone-200 text-center text-xs text-stone-600 leading-relaxed flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#006c4d] shrink-0" />
          <span>
            <strong>AICPA Audit Notice:</strong> OMNiGRC coordinates controls and evidence. Independent SOC 2 attestation reports are performed and issued exclusively by independent CPA firms.
          </span>
        </div>
      </div>
    </section>
  );
};
