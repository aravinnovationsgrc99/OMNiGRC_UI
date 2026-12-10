"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileSpreadsheet,
  Mail,
  Ticket,
  Clock,
  CheckCircle2,
  XCircle,
  BarChart3,
  Sparkles,
  AlertTriangle,
  Layers,
  Zap,
  Target,
} from "lucide-react";

const MOBILE_SWITCH_INTERVAL_MS = 3500;

export const ProblemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedView, setSelectedView] = useState<"fragmented" | "connected">("fragmented");
  const [hoveredView, setHoveredView] = useState<"fragmented" | "connected" | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isSectionVisible, setIsSectionVisible] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [interactionTick, setInteractionTick] = useState(0);

  // Track mobile breakpoint (< 768px) & reduced-motion preference safely
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mobileMq = window.matchMedia("(max-width: 767px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMedia = () => {
      const mobileMatches = mobileMq.matches;
      setIsMobile(mobileMatches);
      if (mobileMatches) {
        setHoveredView(null);
      }
      setPrefersReducedMotion(motionMq.matches);
    };

    syncMedia();

    mobileMq.addEventListener("change", syncMedia);
    motionMq.addEventListener("change", syncMedia);

    return () => {
      mobileMq.removeEventListener("change", syncMedia);
      motionMq.removeEventListener("change", syncMedia);
    };
  }, []);

  // Pause auto-switching when tab is hidden
  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleVisibility = () => {
      setIsPageVisible(!document.hidden);
    };

    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Pause auto-switching when comparison section is scrolled out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsSectionVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatically alternate between both states strictly on visible mobile viewports
  useEffect(() => {
    if (!isMobile || prefersReducedMotion || !isSectionVisible || !isPageVisible) {
      return;
    }

    const timer = window.setInterval(() => {
      setSelectedView((prev) => (prev === "fragmented" ? "connected" : "fragmented"));
    }, MOBILE_SWITCH_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isMobile, prefersReducedMotion, isSectionVisible, isPageVisible, interactionTick]);

  const viewState = isMobile ? selectedView : (hoveredView ?? selectedView);

  const fragmentedItems = [
    {
      label: "SPREADSHEETS",
      detail: "Risk & asset inventories in separate sheets that drift immediately.",
      icon: FileSpreadsheet,
      badge: "Isolated",
    },
    {
      label: "TICKETS",
      detail: "Ad-hoc tasks completely detached from control & clause IDs.",
      icon: Ticket,
      badge: "Isolated",
    },
    {
      label: "EMAIL CHASING",
      detail: "Scattered message threads requesting screenshots 48h before audits.",
      icon: Mail,
      badge: "Isolated",
    },
    {
      label: "CADENCE GAPS",
      detail: "Zero rolling visibility into access reviews or vendor check-ins.",
      icon: Clock,
      badge: "Isolated",
    },
  ];

  const connectedItems = [
    {
      label: "RISK REGISTER",
      detail: "5x5 Likelihood x Impact scoring continuously auto-linked to active assets.",
      icon: AlertTriangle,
      badge: "Unified",
    },
    {
      label: "ASSET INVENTORY",
      detail: "Cloud resources, SaaS, and PII data flows automatically cataloged.",
      icon: Layers,
      badge: "Unified",
    },
    {
      label: "CONTROL MAPPING",
      detail: "Define one security safeguard and auto-crosswalk across global standards.",
      icon: Zap,
      badge: "Unified",
    },
    {
      label: "EVIDENCE VAULT",
      detail: "Automated, cryptographically verifiable proof gathered on schedule.",
      icon: CheckCircle2,
      badge: "Unified",
    },
  ];

  return (
    <section
      ref={sectionRef}
      data-testid="problem-comparison-section"
      className="relative w-full bg-transparent px-4 sm:px-6 lg:px-8 py-6 sm:py-10 border-b border-slate-200/60 dark:border-navy-700/60 overflow-hidden"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#F15E1C]/10 dark:bg-[#F15E1C]/15 blur-3xl"
      />

      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading & Subtitle (Vertically Centered on Desktop) */}
          <div className="lg:col-span-5 text-left space-y-3 sm:space-y-4 my-auto">
            <h2 className="text-[1.55rem] min-[360px]:text-[1.75rem] min-[390px]:text-[1.95rem] min-[420px]:text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-900 dark:text-white tracking-tight leading-tight text-left">
              <span className="block whitespace-nowrap">Compliance Doesn&apos;t</span>
              <span className="block whitespace-nowrap">Fail on Frameworks,</span>
              <span className="block text-[#F15E1C] whitespace-nowrap">It Fails on Fragmentation.</span>
            </h2>

            <p className="text-xs sm:text-base md:text-lg text-slate-700 dark:text-slate-200 font-medium leading-relaxed text-left">
              OMNiGRC bridges the gap between disconnected spreadsheets and heavy enterprise suites.
            </p>
          </div>

          {/* Right Column: Toggle Button Bar + Card Table */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Top Segmented Tab Switcher */}
            <div className="flex justify-center lg:justify-start">
              <div
                onMouseLeave={() => {
                  if (!isMobile) setHoveredView(null);
                }}
                className="w-full max-w-xl p-1.5 rounded-2xl bg-slate-200/80 dark:bg-navy-900 border border-slate-300/80 dark:border-navy-700/80 grid grid-cols-2 gap-1.5 shadow-inner"
              >
                <button
                  type="button"
                  aria-pressed={viewState === "fragmented"}
                  onClick={() => {
                    setSelectedView("fragmented");
                    setHoveredView(null);
                    setInteractionTick((t) => t + 1);
                  }}
                  onMouseEnter={() => {
                    if (!isMobile) setHoveredView("fragmented");
                  }}
                  className={`flex items-center justify-center gap-1.5 min-[380px]:gap-2 px-2 min-[380px]:px-3 sm:px-4 py-2 rounded-xl text-[11px] min-[380px]:text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    viewState === "fragmented"
                      ? "bg-white dark:bg-navy-800 text-[#D4521A] shadow-md border border-[#F15E1C]/30 scale-[1.01]"
                      : "text-slate-700 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-slate-300/40 dark:hover:bg-navy-800/50"
                  }`}
                >
                  <XCircle className="h-3.5 w-3.5 min-[380px]:h-4 min-[380px]:w-4 text-[#D4521A] shrink-0" />
                  <span className="whitespace-normal text-center leading-snug">Fragmented Workstreams</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewState === "connected"}
                  onClick={() => {
                    setSelectedView("connected");
                    setHoveredView(null);
                    setInteractionTick((t) => t + 1);
                  }}
                  onMouseEnter={() => {
                    if (!isMobile) setHoveredView("connected");
                  }}
                  className={`flex items-center justify-center gap-1.5 min-[380px]:gap-2 px-2 min-[380px]:px-3 sm:px-4 py-2 rounded-xl text-[11px] min-[380px]:text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    viewState === "connected"
                      ? "bg-[#2E936F] text-white shadow-md shadow-[#2E936F]/30 scale-[1.01]"
                      : "text-slate-700 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white hover:bg-[#2E936F]/10"
                  }`}
                >
                  <Target className="h-3.5 w-3.5 min-[380px]:h-4 min-[380px]:w-4 shrink-0" />
                  <span className="whitespace-normal text-center leading-snug">OMNiGRC Operating Layer</span>
                </button>
              </div>
            </div>

            {/* Visual Card Display */}
            <div className="w-full min-h-[440px] sm:min-h-[460px]">
              <AnimatePresence mode="wait">
                {viewState === "fragmented" ? (
                  <motion.div
                    key="fragmented-view"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: "easeInOut" }}
                    className="rounded-2xl sm:rounded-3xl border border-amber-200/80 dark:border-rose-900/40 bg-[#FFFDFB] dark:bg-[#0D1526] p-4 sm:p-6 shadow-xl relative space-y-3 sm:space-y-4"
                  >
                    {/* Header Line inside Card */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 pb-2.5 sm:pb-3 border-b border-amber-200/60 dark:border-navy-700/80">
                      <div className="flex items-center gap-2">
                        <XCircle className="h-4 w-4 sm:h-5 sm:w-5 text-[#F15E1C] shrink-0" />
                        <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-[#F15E1C]">
                          DISCONNECTED SYSTEMS &amp; FRICTION
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 font-semibold">
                        High Friction • Manual Work
                      </span>
                    </div>

                    {/* Vertical Stack of 4 Cards */}
                    <div className="space-y-2 sm:space-y-2.5">
                      {fragmentedItems.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={idx}
                            className="p-3 sm:p-3.5 rounded-xl border border-amber-200/60 dark:border-navy-800 bg-white dark:bg-[#0A111F]/80 flex items-start sm:items-center gap-3 shadow-sm hover:border-[#F15E1C]/40 transition-colors"
                          >
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FFEFEA] dark:bg-rose-950/40 text-[#F15E1C] flex items-center justify-center shrink-0 border border-[#F15E1C]/20">
                              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-0.5">
                                <h3 className="font-mono text-xs sm:text-sm font-extrabold text-[#D4521A] dark:text-[#F15E1C] uppercase tracking-wider truncate">
                                  {item.label}
                                </h3>
                                <span className="px-2 py-0.5 rounded-md bg-[#FFE4DE] dark:bg-rose-950/80 text-[#991B1B] dark:text-rose-200 text-[10px] sm:text-[11px] font-mono font-bold shrink-0">
                                  {item.badge}
                                </span>
                              </div>
                              <p className="text-xs text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Impact Banner Card */}
                    <div className="p-3 sm:p-3.5 rounded-xl border border-[#FDBAAB] dark:border-rose-900/60 bg-[#FFECE8] dark:bg-rose-950/30 flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FDBAAB]/40 dark:bg-rose-900/50 text-[#991B1B] dark:text-rose-200 flex items-center justify-center shrink-0">
                        <BarChart3 className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <p className="text-xs sm:text-sm font-extrabold text-[#991B1B] dark:text-rose-200 leading-snug">
                        Resulting Impact: Duplicate work, audit scrambles &amp; low posture confidence.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="connected-view"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: "easeInOut" }}
                    className="rounded-2xl sm:rounded-3xl border border-[#2E936F]/40 dark:border-[#2E936F]/60 bg-[#F5FDF9] dark:bg-[#0A1A14] p-4 sm:p-6 shadow-xl relative space-y-3 sm:space-y-4"
                  >
                    {/* Header Line inside Card */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 pb-2.5 sm:pb-3 border-b border-[#2E936F]/30 dark:border-[#2E936F]/30">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-[#2E936F] shrink-0" />
                        <span className="text-xs sm:text-sm font-mono font-black uppercase tracking-wider text-[#2E936F] dark:text-teal-300">
                          OMNiGRC OPERATING LAYER
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-[#1B664B] dark:text-teal-300 font-bold">
                        Continuous Posture • Live Sync
                      </span>
                    </div>

                    {/* Vertical Stack of 4 Cards */}
                    <div className="space-y-2 sm:space-y-2.5">
                      {connectedItems.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={idx}
                            className="p-3 sm:p-3.5 rounded-xl border border-[#2E936F]/30 dark:border-teal/30 bg-white dark:bg-[#0C241C] flex items-start sm:items-center gap-3 shadow-sm hover:border-[#2E936F] transition-colors"
                          >
                            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#E6F4EF] dark:bg-emerald-950/60 text-[#2E936F] dark:text-emerald-400 flex items-center justify-center shrink-0 border border-[#2E936F]/30">
                              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-0.5">
                                <h3 className="font-mono text-xs sm:text-sm font-extrabold text-[#1B664B] dark:text-teal-300 uppercase tracking-wider truncate">
                                  {item.label}
                                </h3>
                                <span className="px-2 py-0.5 rounded-md bg-[#E6F4EF] dark:bg-emerald-950 text-[#1B664B] dark:text-emerald-300 text-[10px] sm:text-[11px] font-mono font-bold shrink-0">
                                  {item.badge}
                                </span>
                              </div>
                              <p className="text-xs text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Impact Banner Card */}
                    <div className="p-3 sm:p-3.5 rounded-xl border border-[#2E936F]/40 bg-[#E6F4EF] dark:bg-emerald-950/40 flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#2E936F]/20 text-[#2E936F] dark:text-emerald-300 flex items-center justify-center shrink-0">
                        <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <p className="text-xs sm:text-sm font-extrabold text-[#2E936F] dark:text-emerald-300 leading-snug">
                        Resulting Impact: Continuous audit readiness, zero scrambles &amp; live compliance.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;

