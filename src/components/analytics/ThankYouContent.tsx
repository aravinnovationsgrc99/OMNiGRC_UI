"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowRight, Sparkles, BookOpen, ShieldCheck, Clock } from "lucide-react";
import { getStoredAttributionClient } from "@/lib/attribution";
import {
  CampaignContentConfig,
  GENERIC_DEMO_CONTENT,
  matchCampaignByToken,
  resolveCampaign,
} from "@/lib/campaigns";

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const [activeCampaign, setActiveCampaign] = useState<CampaignContentConfig | null>(null);

  useEffect(() => {
    const storedCookie = getStoredAttributionClient();
    let fromStorage: CampaignContentConfig | null = null;
    if (typeof window !== "undefined") {
      try {
        const lastCampaign = window.sessionStorage.getItem("omnigrc_last_demo_campaign");
        if (lastCampaign) {
          fromStorage = matchCampaignByToken(lastCampaign);
        }
      } catch {
        // Ignore storage unavailability
      }
    }

    const resolved =
      resolveCampaign({
        searchParams,
        cookieAttribution: storedCookie,
      }) || fromStorage;

    setActiveCampaign(resolved);
  }, [searchParams]);

  const content = activeCampaign || GENERIC_DEMO_CONTENT;

  return (
    <div key={activeCampaign?.id || "generic"} className="relative z-10 max-w-2xl mx-auto px-4 text-center">
      {/* Success Icon */}
      <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#ffdbcf] dark:bg-orange-950/30 text-[#380d00] dark:text-orange-400 mx-auto mb-6 sm:mb-8 border border-[#F15E1C]/30 dark:border-orange-500/30 shadow-md">
        <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-[#F15E1C] stroke-[2.5]" />
      </div>

      {/* Campaign Badge (when campaign context is present) */}
      {activeCampaign && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffdbcf]/70 dark:bg-orange-950/40 border border-[#F15E1C]/30 text-[#b83d00] dark:text-orange-300 text-xs font-semibold mb-4">
          <ShieldCheck className="h-3.5 w-3.5 text-[#F15E1C]" />
          <span>{activeCampaign.name}</span>
        </div>
      )}

      {/* Heading */}
      <h1 className="text-3xl min-[360px]:text-4xl sm:text-5xl font-extrabold text-[#0d1b36] dark:text-white tracking-tight leading-tight mb-4 text-center">
        {content.thankYouHeading}
      </h1>

      {/* Supporting Message */}
      <p className="text-[#5a4138] dark:text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed mb-6 sm:mb-8 font-medium text-center max-w-xl mx-auto">
        {content.thankYouDescription}
      </p>

      {/* Confirmation Details Card */}
      <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-700/60 bg-white/90 dark:bg-navy-900/90 mb-6 sm:mb-8 text-left space-y-3.5 shadow-sm backdrop-blur-sm">
        <div className="flex items-center gap-2 text-xs font-mono text-[#F15E1C] uppercase font-bold tracking-wider">
          <Sparkles className="h-4 w-4 text-[#F15E1C]" /> What Happens Next
        </div>
        <ul className="text-xs sm:text-sm text-[#5a4138] dark:text-slate-300 space-y-2.5">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" />
            <span>{content.thankYouNextSteps[0]}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Clock className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" />
            <span>{content.thankYouNextSteps[1]}</span>
          </li>
          <li className="flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" />
            <span>{content.thankYouNextSteps[2]}</span>
          </li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
        <Link
          href="/"
          className="w-full sm:w-auto max-w-sm rounded-xl bg-gradient-to-r from-[#F15E1C] to-[#D4521A] px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-white hover:shadow-lg transition-all shadow-md text-center flex items-center justify-center gap-2"
        >
          <span>Return to Homepage</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/resources"
          className="w-full sm:w-auto max-w-sm rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-950 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-[#0d1b36] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-navy-900 transition-all flex items-center justify-center gap-2 text-center"
        >
          <BookOpen className="h-4 w-4 text-[#F15E1C]" />
          <span>Explore Resource Hub</span>
        </Link>
      </div>
    </div>
  );
}
