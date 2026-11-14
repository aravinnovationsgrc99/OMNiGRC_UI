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
    a: "No. In accordance with AICPA standards, official SOC 2 Type I and Type II examination reports can only be issued by an independent, licensed Certified Public Accountant (CPA) firm. OMNiGRC provides the operational software platform to map your policies to Common Criteria, maintain continuous testing cadences, and organize defensible auditor workpapers.",
  },
  {
    q: "How does OMNiGRC support a 6-month or 12-month SOC 2 Type II observation window?",
    a: "A SOC 2 Type II examination evaluates the operational effectiveness of controls over time. OMNiGRC's Compliance Board enforces continuous 30/60/90-day testing cadences across assigned control owners. Automated alerts ensure access reviews, vulnerability scans, and backup drills are executed on schedule, eliminating evidence gaps that cause audit exceptions.",
  },
  {
    q: "Does OMNiGRC store or clone our sensitive customer data?",
    a: "No. OMNiGRC operates on a secure reference-index architecture. Instead of extracting raw database records or duplicating sensitive customer payloads into our systems, OMNiGRC verifies external resource identifiers, configuration pointers, and cryptographic SHA-256 audit hashes for auditor verification.",
  },
  {
    q: "Can our SOC 2 controls be crosswalked to ISO 27001 or HIPAA?",
    a: "Yes. OMNiGRC is built on a unified control mapping architecture. Controls established for SOC 2 Common Criteria (such as access control CC6.1, vulnerability management CC7.2, or change management CC8.1) automatically crosswalk to corresponding ISO 27001:2022 Annex A clauses and HIPAA security rules.",
  },
  {
    q: "What Trust Services Criteria are supported?",
    a: "OMNiGRC supports all five AICPA Trust Services Criteria: Security (Common Criteria CC1.0 through CC9.0, mandatory for all SOC 2 reports), Availability, Confidentiality, Processing Integrity, and Privacy.",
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/50 text-xs font-semibold text-[#f15e1c] mb-3">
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
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-stone-50/70 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-stone-900">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#f15e1c]" : ""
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
          <ShieldCheck className="w-4 h-4 text-[#2e936f] shrink-0" />
          <span>
            <strong>AICPA Audit Notice:</strong> OMNiGRC coordinates controls and evidence. Independent SOC 2 attestation reports are performed and issued exclusively by independent CPA firms.
          </span>
        </div>
      </div>
    </section>
  );
};
