"use client";

import React from "react";
import { Send, Search, Compass, Handshake, ArrowRight } from "lucide-react";

const STEPS = [
  {
    step: "01",
    label: "CONNECT",
    title: "Connect",
    description: "Submit your partnership enquiry and introduce your organization.",
    icon: Send,
    accent: "text-[#F15E1C] bg-[#FFF1EB] dark:bg-orange-950/40 border-[#FDDCD0] dark:border-orange-800/40",
  },
  {
    step: "02",
    label: "UNDERSTAND",
    title: "Understand",
    description: "Our team reviews your business, capabilities and partnership interests.",
    icon: Search,
    accent: "text-[#2E936F] bg-[#E6F4EF] dark:bg-emerald-950/40 border-[#2E936F]/30 dark:border-emerald-800/40",
  },
  {
    step: "03",
    label: "EXPLORE",
    title: "Explore",
    description: "Discuss collaboration opportunities, target customers and possible engagement models.",
    icon: Compass,
    accent: "text-[#F15E1C] bg-[#FFF1EB] dark:bg-orange-950/40 border-[#FDDCD0] dark:border-orange-800/40",
  },
  {
    step: "04",
    label: "COLLABORATE",
    title: "Collaborate",
    description: "Define the next steps and explore a mutually beneficial partnership.",
    icon: Handshake,
    accent: "text-[#2E936F] bg-[#E6F4EF] dark:bg-emerald-950/40 border-[#2E936F]/30 dark:border-emerald-800/40",
  },
];

export const PartnerProcess: React.FC = () => {
  return (
    <section className="relative w-full py-12 sm:py-16 lg:py-20 bg-[#FFFDFB] dark:bg-[#080E1B] border-b border-slate-200/70 dark:border-navy-700/70 transition-colors duration-300">
      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-[#D4521A] dark:text-[#FF7A3D] font-bold">
            PARTNER JOURNEY
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 dark:text-white tracking-tight leading-tight">
            Simple Steps. Meaningful Collaboration.
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
            A transparent, streamlined journey from initial connection to active collaboration.
          </p>
        </div>

        {/* 4-Step Horizontal Desktop / Vertical Mobile Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#0D1526] p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Connector Arrow (Desktop Only, between cards) */}
                {idx < STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-slate-100 dark:bg-navy-800 border border-slate-300 dark:border-navy-700 items-center justify-center text-slate-500 shadow-sm"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}

                <div className="space-y-4">
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-black text-slate-300 dark:text-slate-700">
                      {s.step}
                    </span>
                    <div className={`p-2.5 rounded-xl border ${s.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">
                      STEP {s.step} — {s.label}
                    </span>
                    <h3 className="text-lg font-bold text-navy-900 dark:text-white tracking-tight">
                      {s.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {s.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

