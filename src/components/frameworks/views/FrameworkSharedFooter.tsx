import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, ShieldCheck } from "lucide-react";
import type { Framework } from "@/lib/frameworks";

export const FrameworkSharedFooter: React.FC<{
  fw: Framework;
  ctaAccentBg?: string;
  eyebrowColor?: string;
  surfaceBg?: string;
  extraTruthNote?: string;
  lpHref?: string;
  lpLabel?: string;
}> = ({
  fw,
  ctaAccentBg = "bg-[#b8451a] hover:opacity-90",
  eyebrowColor = "text-[#006c4d] dark:text-[#ffec69]",
  surfaceBg = "bg-white dark:bg-stone-950",
  extraTruthNote,
  lpHref,
  lpLabel,
}) => {
  return (
    <section className={`w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 space-y-10 ${surfaceBg}`}>
      {/* Product Truth Boundary */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-8 border-b border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
        <p className="max-w-4xl leading-relaxed">
          <strong className="font-bold text-stone-900 dark:text-white">
            Product Truth Boundary Notice:{" "}
          </strong>
          OMNiGRC is a governance and compliance management application. It organizes workflows, mappings, and evidence references, but does not issue legal guarantees, official certifications, or replace independent external audits. AI features advise; humans retain final decision authority.
          {extraTruthNote ? ` ${extraTruthNote}` : ""}
        </p>
        <div className={`flex items-center gap-2 font-mono text-[11px] font-bold ${eyebrowColor}`}>
          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Citations: {fw.citations.join(" • ")}</span>
        </div>
      </div>

      {/* Connected Modules */}
      <div className="space-y-4">
        <span className={`font-mono text-[11px] font-bold uppercase tracking-wider block ${eyebrowColor}`}>
          Connected Platform Modules
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
          {fw.relatedWorkflows.map((rel) => (
            <Link
              key={rel.href}
              href={rel.href}
              className="py-4 sm:px-5 first:sm:pl-0 last:sm:pr-0 group flex flex-col justify-between gap-1.5"
            >
              <div className="flex items-center justify-between text-sm font-bold text-stone-900 dark:text-white group-hover:text-[#b8451a] transition-colors">
                <span>{rel.title}</span>
                <ChevronRight className="h-4 w-4 text-stone-500 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                {rel.description}
              </p>
            </Link>
          ))}
        </div>
      </div>

      {/* Walkthrough CTA */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-2">
        <div className="space-y-1.5">
          <span className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono ${eyebrowColor}`}>
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>20-Minute Technical Walkthrough</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight">
            Operationalize {fw.name} with OMNiGRC.
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 max-w-2xl leading-relaxed">
            See how your controls, asset inventories, and evidence cadences align to {fw.name} with human approval gates.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {lpHref && lpLabel && (
            <Link
              href={lpHref}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-stone-900 dark:text-white bg-[#f7d7b0]/40 dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-700 hover:border-[#f15e1c] transition-colors text-xs sm:text-sm"
            >
              {lpLabel}
            </Link>
          )}
          <Link
            href="/demo"
            className={`inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-white transition-opacity shadow-xs text-xs sm:text-sm ${ctaAccentBg}`}
          >
            <span>Request Framework Walkthrough</span>
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
