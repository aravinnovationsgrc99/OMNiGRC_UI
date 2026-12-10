"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALE_CONFIGS, SUPPORTED_LOCALES, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

interface LanguageSwitcherProps {
  compact?: boolean;
  align?: "start" | "end";
  scope?: "user" | "org" | "browser";
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  align = "end",
  scope = "browser",
}) => {
  const { locale, localeConfig, isSwitching, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = async (next: Locale) => {
    setOpen(false);
    if (next === locale) return;
    await setLocale(next, { scope });
    setAnnouncement(LOCALE_CONFIGS[next].nativeName);
  };

  return (
    <div ref={containerRef} className="relative inline-block text-start">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        disabled={isSwitching}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("common.selectLanguage")} (${localeConfig.nativeName})`}
        data-testid="language-switcher-trigger"
        className={`inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-navy-700 bg-white dark:bg-navy-900/80 hover:border-[#f15e1c]/60 text-stone-800 dark:text-slate-100 font-semibold transition-colors cursor-pointer ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-1.5 text-xs sm:text-sm"
        }`}
      >
        <Globe className="w-3.5 h-3.5 text-[#b8451a] dark:text-[#f7d7b0] shrink-0" aria-hidden="true" />
        <span className="font-mono text-[11px] font-bold tracking-wide">
          {localeConfig.shortCode}
        </span>
        {!compact && (
          <span className="hidden xl:inline text-xs font-medium text-stone-700 dark:text-slate-200">
            {localeConfig.nativeName}
          </span>
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 text-stone-500 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          ref={listRef}
          role="listbox"
          aria-label={t("common.selectLanguage")}
          data-testid="language-switcher-menu"
          className={`absolute top-full mt-2 z-50 w-56 rounded-2xl border border-stone-200 dark:border-navy-700 bg-white dark:bg-navy-900 shadow-xl py-1.5 overflow-hidden ${
            align === "end" ? "end-0" : "start-0"
          }`}
        >
          <div className="px-3 py-1.5 border-b border-stone-100 dark:border-navy-800">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-slate-400">
              {t("common.languageLabel")}
            </span>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-stone-100/80 dark:divide-navy-800/70">
            {SUPPORTED_LOCALES.map((code) => {
              const cfg = LOCALE_CONFIGS[code];
              const isSelected = code === locale;
              return (
                <button
                  key={code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  data-testid={`lang-option-${code}`}
                  dir={cfg.dir}
                  onClick={() => handleSelect(code)}
                  className={`w-full px-3 py-2 flex items-center justify-between gap-2 text-start text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#f7d7b0]/40 dark:bg-[#2e936f]/20 text-stone-900 dark:text-white font-bold"
                      : "text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-navy-800"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-100 dark:bg-navy-800 text-stone-700 dark:text-slate-300 shrink-0">
                      {cfg.shortCode}
                    </span>
                    <span className="truncate font-semibold">{cfg.nativeName}</span>
                  </div>
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[#006c4d] dark:text-[#2e936f] shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {announcement ? `${t("common.currentLanguageAnnouncement")} (${announcement})` : ""}
      </span>
    </div>
  );
};
