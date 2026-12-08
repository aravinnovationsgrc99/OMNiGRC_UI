"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FrameworkFaq } from "@/lib/frameworks";

export type FrameworkThemeTone =
  | "iso27001"
  | "iso42001"
  | "soc2"
  | "gdpr"
  | "dpdp"
  | "hipaa";

const THEME_CLASSES: Record<
  FrameworkThemeTone,
  {
    sectionBg: string;
    eyebrowText: string;
    hoverText: string;
    openIcon: string;
    divider: string;
  }
> = {
  iso27001: {
    sectionBg: "bg-white dark:bg-stone-950",
    eyebrowText: "text-[#b8451a] dark:text-[#f7d7b0]",
    hoverText: "hover:text-[#b8451a] dark:hover:text-[#f7d7b0]",
    openIcon: "text-[#b8451a] dark:text-[#f7d7b0]",
    divider: "divide-stone-200 border-stone-200 dark:divide-stone-800 dark:border-stone-800",
  },
  iso42001: {
    sectionBg: "bg-[#ffec69]/15 dark:bg-stone-950",
    eyebrowText: "text-[#b8451a] dark:text-[#ffec69]",
    hoverText: "hover:text-[#b8451a] dark:hover:text-[#ffec69]",
    openIcon: "text-[#b8451a] dark:text-[#ffec69]",
    divider: "divide-[#fab60a]/45 border-[#fab60a]/55 dark:divide-stone-800 dark:border-stone-800",
  },
  soc2: {
    sectionBg: "bg-white dark:bg-stone-950",
    eyebrowText: "text-[#006c4d] dark:text-[#ffec69]",
    hoverText: "hover:text-[#006c4d] dark:hover:text-[#ffec69]",
    openIcon: "text-[#006c4d] dark:text-[#ffec69]",
    divider: "divide-[#2e936f]/30 border-[#2e936f]/35 dark:divide-stone-800 dark:border-stone-800",
  },
  gdpr: {
    sectionBg: "bg-[#f7d7b0]/20 dark:bg-stone-950",
    eyebrowText: "text-[#006c4d] dark:text-[#f7d7b0]",
    hoverText: "hover:text-[#006c4d] dark:hover:text-[#f7d7b0]",
    openIcon: "text-[#006c4d] dark:text-[#f7d7b0]",
    divider: "divide-[#f7d7b0] border-[#f7d7b0] dark:divide-stone-800 dark:border-stone-800",
  },
  dpdp: {
    sectionBg: "bg-[#f7d7b0]/25 dark:bg-stone-950",
    eyebrowText: "text-[#b8451a] dark:text-[#f7d7b0]",
    hoverText: "hover:text-[#b8451a] dark:hover:text-[#f7d7b0]",
    openIcon: "text-[#b8451a] dark:text-[#f7d7b0]",
    divider: "divide-[#f7d7b0] border-[#f7d7b0] dark:divide-stone-800 dark:border-stone-800",
  },
  hipaa: {
    sectionBg: "bg-white dark:bg-stone-950",
    eyebrowText: "text-[#006c4d] dark:text-[#ffec69]",
    hoverText: "hover:text-[#006c4d] dark:hover:text-[#ffec69]",
    openIcon: "text-[#006c4d] dark:text-[#ffec69]",
    divider: "divide-[#2e936f]/30 border-[#2e936f]/35 dark:divide-stone-800 dark:border-stone-800",
  },
};

export const FrameworkFaqAccordion: React.FC<{
  frameworkName: string;
  faqs: FrameworkFaq[];
  tone?: FrameworkThemeTone;
}> = ({ frameworkName, faqs, tone = "iso27001" }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = THEME_CLASSES[tone];

  return (
    <section
      aria-labelledby="fw-faq-heading"
      className={`w-full py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 ${t.sectionBg}`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2">
            <span className={`font-mono text-[11px] font-bold uppercase tracking-wider block ${t.eyebrowText}`}>
              Essential Answers
            </span>
            <h2
              id="fw-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight"
            >
              {frameworkName} FAQ
            </h2>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              Practical clarity on scope, control mapping, evidence tracking, and accreditation boundaries.
            </p>
          </div>

          <div className={`lg:col-span-8 divide-y border-y ${t.divider}`}>
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const btnId = `fw-faq-btn-${idx}`;
              const panelId = `fw-faq-panel-${idx}`;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className={`w-full py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f15e1c] transition-colors cursor-pointer ${t.hoverText}`}
                  >
                    <span className="text-sm sm:text-base font-bold text-stone-900 dark:text-white pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? `rotate-180 ${t.openIcon}` : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="pb-5 text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed pr-6"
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
