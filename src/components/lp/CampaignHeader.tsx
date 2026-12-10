"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useI18n } from "@/i18n/context";

interface CampaignHeaderProps {
  frameworkName: string;
  badgeText?: string;
  formId?: string;
  containerClassName?: string;
}

export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  frameworkName,
  badgeText,
  formId = "lead-form",
  containerClassName = "max-w-7xl",
}) => {
  const { t, isRtl } = useI18n();
  const handleScrollToForm = () => {
    const formElement = document.getElementById(formId);
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      const firstInput = formElement.querySelector("input") as HTMLInputElement | null;
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 300);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 shadow-xs transition-colors">
      <div className={`${containerClassName} mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between`}>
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
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/50 text-[#006c4d] text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#006c4d]" />
            <span>{frameworkName}</span>
          </div>

          {/* Primary Quick CTA Button */}
          <button
            type="button"
            onClick={handleScrollToForm}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl bg-[#b8451a] hover:opacity-90 text-white font-bold text-xs shadow-xs hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-[#b8451a] focus:ring-offset-2 transition-all cursor-pointer group"
            aria-label={t("common.bookWalkthrough")}
          >
            <span>{t("common.bookDemo")}</span>
            <ArrowRight className={`w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform ${isRtl ? "rtl-mirror" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
};
