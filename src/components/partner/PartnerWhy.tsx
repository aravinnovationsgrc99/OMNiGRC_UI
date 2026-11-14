"use client";

import React from "react";
import { Layers, Sparkles, TrendingUp, HeartHandshake } from "lucide-react";

const BENEFITS = [
  {
    num: "01",
    title: "Expand Your Offering",
    description: "Add connected GRC capabilities to your existing consulting, technology or security services.",
    icon: Layers,
    badgeColor: "text-[#F15E1C] bg-[#FFF1EB] dark:bg-orange-950/40",
  },
  {
    num: "02",
    title: "Create More Value",
    description: "Help customers connect risk, assets, controls and evidence through a unified operating workflow.",
    icon: Sparkles,
    badgeColor: "text-[#2E936F] bg-[#E6F4EF] dark:bg-emerald-950/40",
  },
  {
    num: "03",
    title: "Collaborate on Opportunities",
    description: "Explore relevant customer engagements and potential joint business opportunities.",
    icon: TrendingUp,
    badgeColor: "text-[#F15E1C] bg-[#FFF1EB] dark:bg-orange-950/40",
  },
  {
    num: "04",
    title: "Grow Together",
    description: "Build long-term relationships around shared expertise, customer outcomes and market opportunities.",
    icon: HeartHandshake,
    badgeColor: "text-[#2E936F] bg-[#E6F4EF] dark:bg-emerald-950/40",
  },
];

export const PartnerWhy: React.FC = () => {
  return (
    <section className="relative w-full py-12 sm:py-16 lg:py-20 bg-transparent border-b border-slate-200/70 dark:border-navy-700/70 transition-colors duration-300">
      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <span className="font-mono text-xs uppercase tracking-wider text-[#2E936F] dark:text-[#36B386] font-bold">
            MUTUAL VALUE
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 dark:text-white tracking-tight leading-tight">
            A Partnership Built Around Shared Growth
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
            Bring your expertise and customer relationships together with a connected GRC operating layer designed to simplify complex compliance workflows.
          </p>
        </div>

        {/* 4 Benefit Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.num}
                className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-navy-700/80 bg-white/90 dark:bg-[#0D1526]/90 p-6 shadow-sm hover:shadow-md transition-all duration-300 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                      BENEFIT {b.num}
                    </span>
                    <div className={`p-2 rounded-xl ${b.badgeColor} shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white tracking-tight">
                    {b.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {b.description}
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

