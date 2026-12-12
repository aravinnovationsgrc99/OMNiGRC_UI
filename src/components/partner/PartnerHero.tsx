"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, ShieldCheck, Sparkles, Network, Users, Cpu, Share2, Layers, CheckCircle2 } from "lucide-react";

export const PartnerHero: React.FC = () => {
  const scrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    const formElement = document.getElementById("partner-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToOpportunities = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById("partner-opportunities");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#FFFDFB] pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-16 border-b border-[#E8C090]/70 dark:border-navy-700/70 transition-colors duration-300">
      {/* Ambient Radial Warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/4 w-96 h-96 rounded-full bg-[#F15E1C]/10 dark:bg-[#F15E1C]/15 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-10 w-96 h-96 rounded-full bg-[#2E936F]/10 dark:bg-[#2E936F]/15 blur-3xl -z-10"
      />

      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading & Value Proposition */}
          <div className="lg:col-span-7 text-left space-y-4">
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F7D7B0]/50 border border-[#E8C090] text-[11px] font-mono font-semibold tracking-wide text-[#D4521A] dark:bg-orange-950/40 dark:border-orange-800/40 dark:text-[#FF7A3D]">
              <Sparkles className="w-3.5 h-3.5 text-[#F15E1C]" />
              <span>OMNiGRC PARTNER ECOSYSTEM</span>
            </div>

            {/* Main Headline */}
            <h1 className="max-w-xl text-[1.75rem] sm:text-4xl lg:text-[2.75rem] font-bold text-navy-900 dark:text-white tracking-tight leading-[1.2]">
              Build Stronger GRC Solutions.{" "}
              <span className="text-[#F15E1C]">Grow Together.</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 font-medium leading-relaxed max-w-xl">
              Partner with OMNiGRC to help organizations simplify compliance, strengthen risk management, and build a more connected approach to governance.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#partner-form"
                onClick={scrollToForm}
                className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-xl bg-[#F15E1C] hover:bg-[#D4521A] text-white font-semibold text-sm shadow-sm transition-colors active:scale-[0.98] cursor-pointer"
              >
                <span>Become a Partner</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#partner-opportunities"
                onClick={scrollToOpportunities}
                className="inline-flex h-11 items-center justify-center gap-2 px-5 rounded-xl border border-[#2E936F] bg-white hover:bg-[#2E936F]/10 text-[#1E6048] dark:bg-navy-900 dark:text-[#79d9b0] font-semibold text-sm transition-colors cursor-pointer"
              >
                <span>Explore Partnership Opportunities</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Trust Anchors */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#2E936F] shrink-0" />
                Map Once Across 6 Standards
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#2E936F] shrink-0" />
                Strict Human Review Guardrails
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#2E936F] shrink-0" />
                Multi-Tenant Advisory Ready
              </span>
            </div>
          </div>

          {/* Right Column: Visual Partnership Ecosystem Diagram */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl border border-[#E8C090] dark:border-navy-700/80 bg-white dark:bg-[#0D1526] p-4 sm:p-5 shadow-sm">
              {/* Header inside Diagram */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-200/80 dark:border-navy-700/70">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2E936F] animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-wider font-extrabold text-[#D4521A] dark:text-[#FF7A3D]">
                    ECOSYSTEM TOPOLOGY
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Collaborative Model
                </span>
              </div>

              {/* Central Hub with 4 Interconnected Pillars */}
              <div className="py-6 space-y-3.5">
                {/* Central Platform Engine Node */}
                <div className="p-3.5 rounded-xl bg-[#F7D7B0]/35 dark:bg-navy-950 border border-[#2E936F]/35">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#2E936F] text-white shadow-sm shrink-0">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-xs font-black text-navy-900 dark:text-white uppercase tracking-wider">
                          OMNiGRC Operating Layer
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#E6F4EF] dark:bg-emerald-950 text-[#1B664B] dark:text-emerald-300 font-mono text-[10px] font-bold">
                          Core Engine
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium truncate mt-0.5">
                        Unified risk, asset, control crosswalk &amp; telemetry
                      </p>
                    </div>
                  </div>
                </div>

                {/* 4 Connected Nodes Grid */}
                <div className="grid grid-cols-2 gap-2.5">
                  {/* Advisory Node */}
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50/80 dark:bg-navy-900/60 hover:border-[#F15E1C]/40 transition-colors">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-orange-500/10 text-[#F15E1C] shrink-0">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-xs text-navy-900 dark:text-white truncate">
                        Advisory
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      GRC &amp; audit gap closure
                    </p>
                  </div>

                  {/* Technology Node */}
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50/80 dark:bg-navy-900/60 hover:border-[#2E936F]/40 transition-colors">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-[#2E936F] shrink-0">
                        <Cpu className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-xs text-navy-900 dark:text-white truncate">
                        Technology
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Cloud &amp; security integrations
                    </p>
                  </div>

                  {/* Resellers Node */}
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50/80 dark:bg-navy-900/60 hover:border-[#F15E1C]/40 transition-colors">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-orange-500/10 text-[#F15E1C] shrink-0">
                        <Share2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-xs text-navy-900 dark:text-white truncate">
                        Channel
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Portfolio distribution &amp; scale
                    </p>
                  </div>

                  {/* MSSP Node */}
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50/80 dark:bg-navy-900/60 hover:border-[#2E936F]/40 transition-colors">
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-[#2E936F] shrink-0">
                        <ShieldCheck className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-bold text-xs text-navy-900 dark:text-white truncate">
                        MSSP
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      Multi-client continuous GRC
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Telemetry Note */}
              <div className="pt-3 border-t border-slate-200/80 dark:border-navy-700/70 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>Joint Value Creation</span>
                <span className="text-[#2E936F] font-bold">Collaborative Architecture</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

