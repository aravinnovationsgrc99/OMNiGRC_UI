"use client";

import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/context";

interface MobileStickyCtaProps {
  formId?: string;
  label?: string;
}

export const MobileStickyCta: React.FC<MobileStickyCtaProps> = ({
  formId = "lead-form",
  label,
}) => {
  const { t, tPhrase, isRtl } = useI18n();
  const displayLabel = label ? tPhrase(label) : t("common.bookDemo");
  const handleScroll = () => {
    const el = document.getElementById(formId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      const input = el.querySelector("input") as HTMLInputElement | null;
      if (input) {
        setTimeout(() => input.focus(), 300);
      }
    }
  };

  return (
    <div
      role="region"
      aria-label="Quick demo booking bar"
      className="sm:hidden fixed bottom-0 left-0 right-0 z-30 p-3 bg-white/95 dark:bg-stone-950/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 shadow-lg flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-1.5 text-[11px] font-mono text-stone-700 dark:text-stone-300">
        <ShieldCheck className="w-3.5 h-3.5 text-[#006c4d] dark:text-[#2e936f] shrink-0" />
        <span>Continuous GRC</span>
      </div>
      <button
        type="button"
        onClick={handleScroll}
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#b8451a] hover:opacity-90 text-white text-xs font-bold shadow-sm active:scale-95 transition-all"
      >
        <span>{displayLabel}</span>
        <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? "rtl-mirror" : ""}`} />
      </button>
    </div>
  );
};
