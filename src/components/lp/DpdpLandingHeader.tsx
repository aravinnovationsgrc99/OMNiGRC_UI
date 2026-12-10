"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Moon, Sun, ArrowRight } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/i18n/context";

export const DpdpLandingHeader: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { t, isRtl } = useI18n();

  const handleScrollToForm = () => {
    const formElement = document.getElementById("lead-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = document.getElementById("dpdp-full-name") as HTMLInputElement | null;
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 300);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 shadow-xs transition-colors">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 h-14 sm:h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0" aria-label="OMNiGRC Home">
          <Image
            src="/omnigrc-logo.png"
            alt="OMNiGRC - Connected GRC Platform"
            width={180}
            height={56}
            className="h-9 sm:h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Right Action & Conversion CTA */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher compact />
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2e936f]/10 dark:bg-stone-900 border border-[#2e936f]/35 dark:border-stone-700 text-[#006c4d] dark:text-[#ffec69] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>DPDP Act 2023 Ready</span>
          </div>

          {/* Primary Quick CTA Button */}
          <button
            type="button"
            onClick={handleScrollToForm}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-[#b8451a] hover:opacity-90 text-white font-bold text-xs shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-[#b8451a] focus:ring-offset-2 transition-all group"
            aria-label={t("common.bookWalkthrough")}
          >
            <span>{t("common.bookDemo")}</span>
            <ArrowRight className={`w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform ${isRtl ? "rtl-mirror" : ""}`} />
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="p-2 rounded-lg text-stone-700 hover:text-stone-900 dark:text-stone-300 dark:hover:text-white hover:bg-[#f7d7b0]/25 dark:hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-[#006c4d] transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-[#fab60a]" /> : <Moon className="h-4 w-4 text-stone-700" />}
          </button>
        </div>
      </div>
    </header>
  );
};
