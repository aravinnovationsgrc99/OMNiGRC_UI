import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThankYouConversionTracker } from "@/components/analytics/ThankYouConversionTracker";
import { CheckCircle2, ArrowRight, Sparkles, BookOpen, ShieldCheck, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Thank You | OMNiGRC",
  description: "Your submission has been received successfully. Our team will get back to you shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#0d1b36] dark:text-slate-100 selection:bg-[#F15E1C]/20 selection:text-[#0d1b36] dark:selection:text-white dark:selection:bg-teal/30 antialiased flex flex-col justify-between">
      <ThankYouConversionTracker />
      <Header />

      <main className="pt-20 sm:pt-28 pb-12 sm:pb-20 flex-1 flex items-center justify-center relative overflow-hidden bg-grid-mesh-adaptive">
        {/* Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#ffdbcf]/40 dark:bg-orange-950/20 blur-[120px] -z-10"
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          {/* Success Icon */}
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#ffdbcf] dark:bg-orange-950/30 text-[#380d00] dark:text-orange-400 mx-auto mb-6 sm:mb-8 border border-[#F15E1C]/30 dark:border-orange-500/30 shadow-md">
            <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-[#F15E1C] stroke-[2.5]" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl min-[360px]:text-4xl sm:text-5xl font-extrabold text-[#0d1b36] dark:text-white tracking-tight leading-tight mb-4 text-center">
            Thank You!
          </h1>

          {/* Supporting Message */}
          <p className="text-[#5a4138] dark:text-slate-300 text-base sm:text-lg lg:text-xl leading-relaxed mb-6 sm:mb-8 font-medium text-center max-w-xl mx-auto">
            Your submission has been received successfully. Our team will get back to you shortly.
          </p>

          {/* Confirmation Details Card */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-700/60 bg-white/90 dark:bg-navy-900/90 mb-6 sm:mb-8 text-left space-y-3.5 shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-[#F15E1C] uppercase font-bold tracking-wider">
              <Sparkles className="h-4 w-4 text-[#F15E1C]" /> What Happens Next
            </div>
            <ul className="text-xs sm:text-sm text-[#5a4138] dark:text-slate-300 space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" />
                <span>Our GRC specialists review your requirements and target compliance frameworks.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" />
                <span>Our team will follow up directly to arrange a walkthrough and discuss next steps.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" />
                <span>All communication and architectural discussions remain strictly confidential.</span>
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
      </main>

      <Footer />
    </div>
  );
}
