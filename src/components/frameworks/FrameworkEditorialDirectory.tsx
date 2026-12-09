"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FRAMEWORKS, type Framework } from "@/lib/frameworks";

type CategoryFilter = "all" | "security" | "privacy" | "ai";

interface FrameworkVisualMeta {
  category: Exclude<CategoryFilter, "all">;
  categoryLabel: string;
  structuralMetric: string;
  accentBarHex: string;
  surfaceTint: string;
  badgeClasses: string;
  lpHref?: string;
}

const META_BY_CODE: Record<Framework["code"], FrameworkVisualMeta> = {
  ISO27001: {
    category: "security",
    categoryLabel: "Information Security",
    structuralMetric: "93 Annex A Controls",
    accentBarHex: "#f15e1c",
    surfaceTint: "bg-[#f7d7b0]/20",
    badgeClasses: "bg-[#f7d7b0] text-stone-900 border-[#f15e1c]/45",
    lpHref: "/lp/iso-27001",
  },
  ISO42001: {
    category: "ai",
    categoryLabel: "AI Governance",
    structuralMetric: "AIMS + Human Gate",
    accentBarHex: "#fab60a",
    surfaceTint: "bg-[#ffec69]/20",
    badgeClasses: "bg-[#ffec69] text-stone-900 border-[#fab60a]",
    lpHref: "/lp/iso-42001",
  },
  SOC2: {
    category: "security",
    categoryLabel: "Trust & Assurance",
    structuralMetric: "CC1–CC9 + 5 Criteria",
    accentBarHex: "#2e936f",
    surfaceTint: "bg-[#2e936f]/8",
    badgeClasses: "bg-[#2e936f]/15 text-[#006c4d] border-[#2e936f]/45",
    lpHref: "/lp/soc-2",
  },
  GDPR: {
    category: "privacy",
    categoryLabel: "EU / UK Privacy",
    structuralMetric: "Art. 30 RoPA + Art. 35 DPIA",
    accentBarHex: "#2e936f",
    surfaceTint: "bg-[#f7d7b0]/15",
    badgeClasses: "bg-[#f7d7b0]/75 text-stone-900 border-[#2e936f]/45",
    lpHref: "/lp/gdpr",
  },
  DPDP: {
    category: "privacy",
    categoryLabel: "India Statutory Privacy",
    structuralMetric: "Sec 5–13 Fiduciary SLA",
    accentBarHex: "#f15e1c",
    surfaceTint: "bg-[#f7d7b0]/25",
    badgeClasses: "bg-[#f7d7b0] text-stone-900 border-[#f15e1c]/45",
    lpHref: "/lp/dpdp-compliance",
  },
  HIPAA: {
    category: "privacy",
    categoryLabel: "US Healthcare ePHI",
    structuralMetric: "§164.308–314 Safeguards",
    accentBarHex: "#2e936f",
    surfaceTint: "bg-[#2e936f]/10",
    badgeClasses: "bg-[#ffec69]/80 text-stone-900 border-[#2e936f]/45",
    lpHref: "/lp/hipaa",
  },
};

const MicroArchitectureGlyph: React.FC<{ code: Framework["code"] }> = ({ code }) => {
  if (code === "ISO27001") {
    return (
      <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="4" width="24" height="20" rx="2" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.5" />
        <rect x="30" y="4" width="12" height="20" rx="2" fill="#ffffff" stroke="#f15e1c" strokeWidth="1.5" />
        <rect x="46" y="4" width="16" height="20" rx="2" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.5" />
        <rect x="66" y="4" width="20" height="20" rx="2" fill="#f15e1c" />
      </svg>
    );
  }
  if (code === "ISO42001") {
    return (
      <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
        <line x1="8" y1="14" x2="80" y2="14" stroke="#fab60a" strokeWidth="2" />
        <circle cx="14" cy="14" r="6" fill="#ffec69" stroke="#f15e1c" strokeWidth="1.5" />
        <circle cx="44" cy="14" r="7" fill="#fab60a" stroke="#1c1917" strokeWidth="1.5" />
        <polygon points="74,7 82,14 74,21 66,14" fill="#f15e1c" />
      </svg>
    );
  }
  if (code === "SOC2") {
    return (
      <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
        <circle cx="24" cy="14" r="11" fill="none" stroke="#2e936f" strokeWidth="2" />
        <circle cx="24" cy="14" r="5" fill="#2e936f" />
        <line x1="40" y1="14" x2="84" y2="14" stroke="#2e936f" strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="60" cy="14" r="3" fill="#f15e1c" />
        <circle cx="78" cy="14" r="3" fill="#2e936f" />
      </svg>
    );
  }
  if (code === "GDPR") {
    return (
      <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
        <path d="M6 20 C24 4, 44 24, 62 10 S78 14, 84 8" fill="none" stroke="#2e936f" strokeWidth="2" />
        <circle cx="6" cy="20" r="4" fill="#f7d7b0" stroke="#2e936f" strokeWidth="1.5" />
        <circle cx="46" cy="15" r="4" fill="#2e936f" />
        <circle cx="82" cy="9" r="4" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.5" />
      </svg>
    );
  }
  if (code === "DPDP") {
    return (
      <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
        <path d="M12 22 A32 22 0 0 1 76 22" fill="none" stroke="#f15e1c" strokeWidth="2" />
        <circle cx="12" cy="22" r="4" fill="#f7d7b0" stroke="#f15e1c" strokeWidth="1.5" />
        <circle cx="44" cy="7" r="4.5" fill="#f15e1c" />
        <circle cx="76" cy="22" r="4" fill="#ffec69" stroke="#f15e1c" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 88 28" className="w-20 h-7 shrink-0" aria-hidden="true">
      <rect x="6" y="4" width="76" height="20" rx="10" fill="none" stroke="#2e936f" strokeWidth="1.5" />
      <rect x="14" y="8" width="60" height="12" rx="6" fill="none" stroke="#fab60a" strokeWidth="1.5" />
      <rect x="26" y="11" width="36" height="6" rx="3" fill="#2e936f" />
    </svg>
  );
};

export const FrameworkEditorialDirectory: React.FC = () => {
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const visibleFrameworks = FRAMEWORKS.filter((fw) => {
    if (filter === "all") return true;
    return META_BY_CODE[fw.code].category === filter;
  });

  const filters: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "All Standards (6)" },
    { id: "security", label: "Security & Assurance" },
    { id: "privacy", label: "Privacy & Data Laws" },
    { id: "ai", label: "AI Governance" },
  ];

  return (
    <section
      id="framework-guides-list"
      aria-labelledby="fw-guides-heading"
      className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950"
    >
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0] block">
              Dedicated Visual Architectures
            </span>
            <h2
              id="fw-guides-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight mt-0.5"
            >
              Six Purpose-Built Compliance Experiences
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter framework architecture guides"
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e936f] ${
                    active
                      ? "bg-[#006c4d] text-white"
                      : "bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:border-[#f15e1c]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
          {visibleFrameworks.map((fw, idx) => {
            const meta = META_BY_CODE[fw.code];
            return (
              <article
                key={fw.code}
                className={`py-7 sm:py-8 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center transition-colors ${meta.surfaceTint} dark:bg-stone-950`}
              >
                <div className="lg:col-span-3 flex items-start gap-4">
                  <span
                    className="w-1 self-stretch rounded-full shrink-0"
                    style={{ backgroundColor: meta.accentBarHex }}
                    aria-hidden="true"
                  />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-stone-700 dark:text-stone-400">
                      <span>0{idx + 1}</span>
                      <span>•</span>
                      <span>{meta.categoryLabel}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                      <Link href={`/frameworks/${fw.slug}`} className="hover:text-[#b8451a] transition-colors">
                        {fw.name}
                      </Link>
                    </h3>
                    <div className="flex items-center gap-3">
                      <MicroArchitectureGlyph code={fw.code} />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-stone-700 dark:text-stone-400">
                        {meta.structuralMetric}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-2.5">
                  <p className="font-mono text-xs font-bold text-[#b8451a] dark:text-[#f7d7b0]">
                    {fw.headerDesc} — {fw.region}
                  </p>
                  <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
                    {fw.desc}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {fw.citations.map((c) => (
                      <span
                        key={c}
                        className={`px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold dark:bg-stone-900 dark:border-stone-700 dark:text-[#f7d7b0] ${meta.badgeClasses}`}
                      >
                        {c}
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#006c4d] dark:text-[#ffec69] ml-1">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      Human-approved workflow
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-start lg:items-end justify-between gap-2.5">
                  <Link
                    href={`/frameworks/${fw.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-white bg-[#b8451a] hover:opacity-90 transition-opacity text-xs"
                  >
                    <span>Explore {fw.name} Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  {meta.lpHref && (
                    <Link
                      href={meta.lpHref}
                      className="font-mono text-[11px] font-bold text-[#006c4d] dark:text-[#ffec69] hover:underline px-1"
                    >
                      Interactive Solution Overview →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
