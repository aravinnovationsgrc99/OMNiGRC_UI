"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Shield,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Server,
  FileCheck2,
  CalendarCheck,
  ShieldAlert,
  Globe,
  Award,
} from "lucide-react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/i18n/context";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FRAMEWORKS } from "@/lib/frameworks";
import { PILLARS } from "@/lib/pillars";

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { t, isRtl } = useI18n();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const scrollY = window.scrollY;
    const body = document.body;
    const previous = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = previous.overflow;
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      document.removeEventListener("keydown", onKeyDown);
      window.scrollTo(0, scrollY);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    let ticking = false;
    const bar = document.getElementById("scroll-progress-bar");

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
          if (bar) {
            bar.style.width = `${progress}%`;
          }
          if (window.scrollY > 20) {
            setScrolled(true);
          } else {
            setScrolled(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileSection = (section: string) => {
    setMobileExpandedSection(mobileExpandedSection === section ? null : section);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 bg-white/95 dark:bg-[#0A111F]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-navy-700/80 shadow-md"
    >
      {/* Subtle Scroll Progress Indicator Bar */}
      <div
        id="scroll-progress-bar"
        aria-hidden="true"
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#F15E1C] via-[#FAB60A] to-[#2E936F] dark:from-teal dark:via-teal-300 dark:to-amber transition-all duration-150 z-50 opacity-90 shadow-sm"
        style={{ width: "0%" }}
      />
      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* ── Brand Logo ── */}
          <Link href="/" className="group flex items-center shrink-0" aria-label="OMNiGRC home">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="flex items-center px-1 sm:px-2 py-1 rounded-lg shrink-0"
            >
              <Image
                src="/omnigrc-logo.webp"
                alt="OMNiGRC - Connected GRC Platform"
                width={140}
                height={100}
                className="h-10 w-auto max-w-full object-contain aspect-[140/100] shrink-0"
                priority
              />
            </motion.div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
            {/* Mega Menu: Workflows */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("workflows")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="whitespace-nowrap flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60">
                Workflows <ChevronDown className={`h-4 w-4 transition-transform ${activeMenu === "workflows" ? "rotate-180 text-[#2E936F] dark:text-teal" : ""}`} />
              </button>
              <AnimatePresence>
                {activeMenu === "workflows" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[94vw] max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-teal/30 bg-white/95 dark:bg-[#16233F] p-6 shadow-2xl backdrop-blur-xl flex flex-col gap-6"
                  >
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4521A] dark:text-amber font-mono">
                        Ten Connected GRC Workflows
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                        <Link
                          href="/products/risk-register"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                            <ShieldAlert className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Risk Register</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              5x5 Scoring &amp; residual tracking
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/asset-inventory"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                            <Server className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Asset &amp; Inventory</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Cloud infra discovery &amp; ownership
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/control-mapping"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Control Mapping</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Map once across frameworks
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/compliance-board"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                            <CalendarCheck className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Compliance Board</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              30/60/90-day testing cadence
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/vulnerabilities"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                            <ShieldAlert className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Vulnerabilities</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Asset-linked finding governance
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/vendors"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                            <Globe className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Vendors</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Third-party supply chain risk
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/policies"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                            <FileCheck2 className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Policies</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Centralized review lifecycle
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/audits"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                            <Award className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Audits</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Structured assessments &amp; workpapers
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/remediation"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                            <Shield className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Remediation</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              Corrective action SLA tracking
                            </p>
                          </div>
                        </Link>

                        <Link
                          href="/products/evidence"
                          className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                            <FileCheck2 className="h-4 w-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                              <span className="truncate">Evidence References</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              External evidence reference/index layer
                            </p>
                          </div>
                        </Link>
                      </div>
                    </div>

                    <div className="w-full border-t border-slate-200 dark:border-navy-700/60 pt-5">
                      <div className="w-full rounded-xl bg-gradient-to-r from-[#2E936F]/10 via-[#F7D7B0]/20 to-[#2E936F]/10 dark:from-teal/20 dark:via-navy-800/80 dark:to-teal/20 p-5 border border-[#2E936F]/30 dark:border-teal/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-1.5">
                            <h4 className="text-sm font-bold text-navy-900 dark:text-white">AI Assists. Humans Decide.</h4>
                          </div>
                          <p className="text-2xs sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                            Data-minimized clause correlation with mandatory human review and approval.
                          </p>
                        </div>
                        <div className="shrink-0 w-full md:w-auto">
                          <Link href="/demo">
                            <Button variant="primary" size="sm" className="w-full md:w-auto" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                              Book a Walkthrough
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mega Menu: Frameworks */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("frameworks")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="whitespace-nowrap flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60">
                Frameworks <ChevronDown className={`h-4 w-4 transition-transform ${activeMenu === "frameworks" ? "rotate-180 text-[#2E936F] dark:text-teal" : ""}`} />
              </button>
              <AnimatePresence>
                {activeMenu === "frameworks" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[92vw] max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-teal/30 bg-white/95 dark:bg-[#16233F] p-6 shadow-2xl backdrop-blur-xl"
                  >
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-navy-700/60 pb-3 mb-4">
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-[#D4521A] dark:text-amber font-semibold block mb-0.5">
                          SUPPORTED STANDARDS
                        </span>
                        <h4 className="font-bold text-navy-900 dark:text-white text-sm">Documented Framework Support</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Map once and align across core compliance baselines</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 ml-3">
                        <Link
                          href="/compliance"
                          className="text-xs font-semibold text-[#F15E1C] hover:underline flex items-center gap-1 group"
                        >
                          Compliance Hub <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <span className="text-slate-300 dark:text-navy-700" aria-hidden="true">|</span>
                        <Link
                          href="/frameworks"
                          className="text-xs font-semibold text-[#2E936F] dark:text-teal hover:underline flex items-center gap-1 group"
                        >
                          All Frameworks <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                      <Link
                        href="/frameworks/iso-27001"
                        className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                          <ShieldCheck className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                            <span className="truncate">ISO 27001:2022</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            ISMS Information Security Governance
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/frameworks/soc-2"
                        className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                      >
                        <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                          <FileCheck2 className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                            <span className="truncate">SOC 2 Type II</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            AICPA Trust Services Criteria
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/frameworks/iso-42001"
                        className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                          <Sparkles className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                            <span className="truncate">ISO 42001:2023</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            Artificial Intelligence Management (AIMS)
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/frameworks/gdpr"
                        className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                      >
                        <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                          <Globe className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                            <span className="truncate">GDPR &amp; UK GDPR</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            EU &amp; UK Data Protection Governance
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/frameworks/dpdp"
                        className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#2E936F]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                      >
                        <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15 group-hover:scale-105 transition-transform">
                          <Shield className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#2E936F] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                            <span className="truncate">DPDP Act 2023</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#2E936F] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            Digital Personal Data Protection (India)
                          </p>
                        </div>
                      </Link>

                      <Link
                        href="/frameworks/hipaa"
                        className="group flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 hover:bg-white dark:hover:bg-navy-800/90 hover:border-[#F15E1C]/40 dark:hover:border-teal/50 hover:shadow-md transition-all"
                      >
                        <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15 group-hover:scale-105 transition-transform">
                          <Award className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-navy-900 dark:text-white group-hover:text-[#F15E1C] dark:group-hover:text-teal transition-colors flex items-center justify-between">
                            <span className="truncate">HIPAA Security Rule</span>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F15E1C] dark:group-hover:text-teal group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-1" />
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            Healthcare ePHI Protection
                          </p>
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mega Menu: Solutions */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("solutions")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="whitespace-nowrap flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60">
                Solutions <ChevronDown className={`h-4 w-4 transition-transform ${activeMenu === "solutions" ? "rotate-180 text-[#2E936F] dark:text-teal" : ""}`} />
              </button>
              <AnimatePresence>
                {activeMenu === "solutions" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[90vw] max-w-md max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-teal/30 bg-white/95 dark:bg-[#16233F] p-5 shadow-2xl backdrop-blur-xl space-y-2"
                  >
                    <h4 className="text-xs font-mono uppercase text-[#D4521A] dark:text-amber font-bold mb-2">By Customer Segment</h4>
                    <Link href="/solutions/lean-security-teams" className="block p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-200">
                      <p className="font-bold text-xs">Lean Security Teams</p>
                      <p className="text-2xs text-slate-500">Unify risk, asset, and control tracking without overhead</p>
                    </Link>
                    <Link href="/solutions/security-leaders" className="block p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-200">
                      <p className="font-bold text-xs">Security Leaders &amp; CISOs</p>
                      <p className="text-2xs text-slate-500">Board-ready reporting &amp; multi-framework crosswalks</p>
                    </Link>
                    <Link href="/solutions/compliance-managers" className="block p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-200">
                      <p className="font-bold text-xs">Compliance Managers</p>
                      <p className="text-2xs text-slate-500">Automate testing cadences and evidence compilation</p>
                    </Link>
                    <Link href="/solutions/saas-growing-organizations" className="block p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-200">
                      <p className="font-bold text-xs">SaaS &amp; Growing Orgs</p>
                      <p className="text-2xs text-slate-500">Accelerate SOC 2 &amp; ISO readiness for market expansion</p>
                    </Link>
                    <Link href="/solutions/mssp" className="block p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-200">
                      <p className="font-bold text-xs">MSSP Partners</p>
                      <p className="text-2xs text-slate-500">Multi-tenant client governance and advisory tools</p>
                    </Link>
                    <div className="pt-2 border-t border-slate-200 dark:border-navy-700/60 mt-1">
                      <Link
                        href="/become-a-partner"
                        className="flex items-center justify-between p-2 rounded-lg bg-[#2E936F]/10 dark:bg-teal/20 text-[#2E936F] dark:text-teal hover:bg-[#2E936F]/20 font-bold text-xs transition-colors"
                      >
                        <span>Become a Partner</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/how-it-works"
              className="whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60"
            >
              How It Works
            </Link>

            <Link
              href="/trust"
              className="whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60"
            >
              Trust
            </Link>

            <Link
              href="/resources"
              className="whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60"
            >
              Resources
            </Link>

            <Link
              href="/pricing"
              className="whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-[#2E936F] dark:hover:text-teal transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-navy-800/60"
            >
              Pricing
            </Link>
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher compact />

            {/* Theme Toggle Button */}
            <button
              suppressHydrationWarning
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-navy-700/60 bg-slate-100 dark:bg-navy-900/80 text-[#D4521A] dark:text-amber hover:text-[#2E936F] dark:hover:text-white hover:border-[#2E936F]/40 dark:hover:border-teal/40 transition-all focus:outline-none focus:ring-2 focus:ring-[#2E936F] dark:focus:ring-teal"
              aria-label={t("common.themeToggleLabel")}
              title={t("common.themeToggleLabel")}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber" />
              ) : (
                <Moon className="h-4 w-4 text-[#2E936F]" />
              )}
            </button>
            <div aria-live="polite" className="sr-only">
              {theme === "dark" ? t("common.darkMode") : t("common.lightMode")}
            </div>

            <Link href="/demo">
              <Button
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className={`h-3.5 w-3.5 ${isRtl ? "rtl-mirror" : ""}`} />}
              >
                {t("common.requestDemo")}
              </Button>
            </Link>
          </div>

          {/* Mobile Language Switcher, Demo CTA & Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher compact />

            {/* Mobile Book a Demo CTA */}
            <Link
              href="/demo"
              className="inline-flex items-center justify-center gap-1.5 h-11 px-3 rounded-xl bg-[#F15E1C] hover:bg-[#D4521A] text-white font-bold text-xs leading-none shadow-sm transition-colors active:scale-[0.98] shrink-0"
            >
              <span>{t("common.bookDemo")}</span>
              <ArrowRight className={`h-3.5 w-3.5 stroke-[2.5] shrink-0 ${isRtl ? "rtl-mirror" : ""}`} />
            </Link>

            <button
              suppressHydrationWarning
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-11 w-11 flex items-center justify-center rounded-xl border border-slate-200/80 dark:border-navy-700/40 text-navy-900 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-[#2E936F]"
              aria-label={mobileMenuOpen ? t("nav.openMenu") : t("nav.openMenu")}
              aria-expanded={mobileMenuOpen}
              aria-controls="site-mobile-nav"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="site-mobile-nav"
            role="navigation"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="lg:hidden fixed inset-x-0 top-16 z-40 flex h-[calc(100dvh-4rem)] flex-col gap-4 overflow-x-hidden overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-5 pt-4 pb-8 text-slate-900 dark:border-navy-700/80 dark:bg-[#0A111F] dark:text-slate-100"
          >
            <div className="space-y-1">
              {/* Workflows Accordion */}
              <button
                onClick={() => toggleMobileSection("workflows")}
                className="flex items-center justify-between w-full py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors"
              >
                <span>Workflows</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpandedSection === "workflows" ? "rotate-180 text-[#2E936F] dark:text-teal" : ""}`} />
              </button>
              {mobileExpandedSection === "workflows" && (
                <div className="space-y-2 my-2 pl-2">
                  <div className="grid grid-cols-1 gap-2.5">
                    <Link href="/products/risk-register" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15">
                        <ShieldAlert className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Risk Register</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">5x5 Scoring &amp; residual tracking</p>
                      </div>
                    </Link>
                    <Link href="/products/asset-inventory" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15">
                        <Server className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Asset &amp; Inventory</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Cloud infra discovery &amp; ownership</p>
                      </div>
                    </Link>
                    <Link href="/products/control-mapping" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15">
                        <Sparkles className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Control Mapping</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Map once across frameworks</p>
                      </div>
                    </Link>
                    <Link href="/products/compliance-board" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15">
                        <CalendarCheck className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Compliance Board</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">30/60/90-day testing cadence</p>
                      </div>
                    </Link>
                    <Link href="/products/vulnerabilities" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15">
                        <ShieldAlert className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Vulnerabilities</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Asset-linked finding governance</p>
                      </div>
                    </Link>
                    <Link href="/products/vendors" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15">
                        <Globe className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Vendors</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Third-party supply chain risk</p>
                      </div>
                    </Link>
                    <Link href="/products/policies" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15">
                        <FileCheck2 className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Policies</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Centralized review lifecycle</p>
                      </div>
                    </Link>
                    <Link href="/products/audits" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15">
                        <Award className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Audits</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Structured assessments &amp; workpapers</p>
                      </div>
                    </Link>
                    <Link href="/products/remediation" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] shrink-0 mt-0.5 border border-orange-500/15">
                        <Shield className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Remediation</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Corrective action SLA tracking</p>
                      </div>
                    </Link>
                    <Link href="/products/evidence" onClick={() => setMobileMenuOpen(false)} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all">
                      <div className="p-2 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal shrink-0 mt-0.5 border border-emerald-500/15">
                        <FileCheck2 className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-navy-900 dark:text-white">Evidence References</div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">External evidence reference layer</p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}

              {/* Frameworks Accordion */}
              <button
                onClick={() => toggleMobileSection("frameworks")}
                className="flex items-center justify-between w-full py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors"
              >
                <span>Frameworks</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpandedSection === "frameworks" ? "rotate-180 text-[#2E936F] dark:text-teal" : ""}`} />
              </button>
              {mobileExpandedSection === "frameworks" && (
                <div className="space-y-2 my-2 pl-2">
                  <Link
                    href="/compliance"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl border border-orange-500/30 bg-orange-500/5 text-xs font-bold text-[#F15E1C] mb-2"
                  >
                    <span>Compliance Hub &amp; Landing Pages</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <div className="grid grid-cols-1 gap-2.5">
                    {FRAMEWORKS.map((fw, idx) => (
                      <Link
                        key={fw.code}
                        href={`/frameworks/${fw.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/90 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/90 hover:bg-white dark:hover:bg-navy-800 transition-all"
                      >
                        <div
                          className={`p-2 rounded-lg shrink-0 mt-0.5 border ${
                            idx % 2 === 0
                              ? "bg-emerald-500/10 dark:bg-emerald-500/20 text-[#2E936F] dark:text-teal border-emerald-500/15"
                              : "bg-orange-500/10 dark:bg-orange-500/20 text-[#F15E1C] border-orange-500/15"
                          }`}
                        >
                          {idx % 2 === 0 ? <ShieldCheck className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-bold text-xs text-navy-900 dark:text-white block">{fw.name}</span>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{fw.oneLiner}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Solutions Accordion */}
              <button
                onClick={() => toggleMobileSection("solutions")}
                className="flex items-center justify-between w-full py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors"
              >
                <span>Solutions</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileExpandedSection === "solutions" ? "rotate-180 text-[#2E936F] dark:text-teal" : ""}`} />
              </button>
              {mobileExpandedSection === "solutions" && (
                <div className="space-y-2 my-2 pl-2">
                  <div className="grid grid-cols-1 gap-2">
                    <Link href="/solutions/lean-security-teams" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50 dark:bg-navy-900/90 block">
                      <span className="font-bold text-xs text-navy-900 dark:text-white block">Lean Security Teams</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Unify risk, asset, and control tracking without overhead</p>
                    </Link>
                    <Link href="/solutions/security-leaders" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50 dark:bg-navy-900/90 block">
                      <span className="font-bold text-xs text-navy-900 dark:text-white block">Security Leaders &amp; CISOs</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Board-ready reporting &amp; multi-framework crosswalks</p>
                    </Link>
                    <Link href="/solutions/compliance-managers" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50 dark:bg-navy-900/90 block">
                      <span className="font-bold text-xs text-navy-900 dark:text-white block">Compliance Managers</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Automate testing cadences and evidence compilation</p>
                    </Link>
                    <Link href="/solutions/saas-growing-organizations" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50 dark:bg-navy-900/90 block">
                      <span className="font-bold text-xs text-navy-900 dark:text-white block">SaaS &amp; Growing Orgs</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Accelerate SOC 2 &amp; ISO readiness for market expansion</p>
                    </Link>
                    <Link href="/solutions/mssp" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl border border-slate-200 dark:border-navy-700/80 bg-slate-50 dark:bg-navy-900/90 block">
                      <span className="font-bold text-xs text-navy-900 dark:text-white block">MSSP Partners</span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Multi-tenant client governance and advisory tools</p>
                    </Link>
                    <Link href="/become-a-partner" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl border border-[#2E936F]/40 dark:border-teal/50 bg-[#E6F4EF]/70 dark:bg-emerald-950/40 block">
                      <div className="flex items-center justify-between text-[#1B664B] dark:text-emerald-300 font-bold text-xs">
                        <span>Become an OMNiGRC Partner</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Explore advisory, tech, reseller &amp; MSSP collaboration</p>
                    </Link>
                  </div>
                </div>
              )}

              {/* Direct Navigation Links */}
              <Link
                href="/how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                How It Works
              </Link>
              <Link
                href="/trust"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                Trust
              </Link>
              <Link
                href="/resources"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                Resources
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                Ctrl + GRC Blog
              </Link>
              <Link
                href="/become-a-partner"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-[#2E936F] dark:text-emerald-400 hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center justify-between"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                Pricing
              </Link>
              <Link
                href="/about-us"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                About Us
              </Link>
              <Link
                href="/contact-us"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-3 rounded-xl min-h-[48px] text-base font-bold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-navy-800/60 transition-colors flex items-center"
              >
                Contact Us
              </Link>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-navy-700/60 flex items-center gap-3">
              <Link
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1"
              >
                <div className="w-full h-12 px-6 rounded-full bg-[#F15E1C] hover:bg-[#D4521A] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg shadow-orange-500/20 transition-all active:scale-[0.98]">
                  <span>Book a Demo</span>
                  <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                </div>
              </Link>

              {/* Dark Mode Toggle beside Demo Option */}
              <button
                suppressHydrationWarning
                onClick={toggleTheme}
                className="h-12 w-12 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full border border-slate-200 dark:border-navy-700/60 bg-slate-100 dark:bg-navy-900/80 text-[#F15E1C] dark:text-amber hover:text-[#2E936F] dark:hover:text-teal focus:outline-none focus:ring-2 focus:ring-[#F15E1C] shadow-sm transition-all active:scale-95 shrink-0"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              >
                {theme === "dark" ? <Sun className="h-5 w-5 text-amber" /> : <Moon className="h-5 w-5 text-[#2E936F]" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
