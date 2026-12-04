import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, CheckCircle2, Handshake, ShieldCheck, Users2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Partnership Enquiry Received",
  description:
    "Your OMNiGRC partnership enquiry has been submitted successfully. Our team will review your information and follow up.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PartnershipThankYouPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#0d1b36] dark:text-slate-100 selection:bg-[#F15E1C]/20 selection:text-[#0d1b36] dark:selection:text-white dark:selection:bg-teal/30 antialiased flex flex-col justify-between">
      <Header />

      <main className="pt-20 sm:pt-28 pb-12 sm:pb-20 flex-1 flex items-center justify-center relative overflow-hidden bg-grid-mesh-adaptive">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[480px] rounded-full bg-emerald-200/30 dark:bg-teal-950/20 blur-[120px] -z-10"
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#E6F4EF] dark:bg-emerald-950/50 text-[#006c4d] dark:text-emerald-400 mx-auto mb-6 sm:mb-8 border border-[#2E936F]/30 shadow-md">
            <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 stroke-[2.5]" aria-hidden="true" />
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 text-xs font-mono font-bold uppercase tracking-wider text-[#006c4d] dark:text-teal-300 mb-4">
            <Handshake className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Partner Program</span>
          </span>

          <h1 className="text-3xl min-[360px]:text-4xl sm:text-5xl font-extrabold text-[#0d1b36] dark:text-white tracking-tight leading-tight mb-4">
            Partnership Enquiry Received
          </h1>

          <p className="text-[#5a4138] dark:text-slate-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 font-medium max-w-xl mx-auto">
            Thank you for submitting your partnership enquiry with OMNiGRC. Our team has received your details cleanly.
          </p>

          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-navy-700/60 bg-white/95 dark:bg-navy-900/90 mb-6 sm:mb-8 text-left space-y-3.5 shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-[#006c4d] dark:text-teal-400 uppercase font-bold tracking-wider">
              <Users2 className="h-4 w-4" aria-hidden="true" />
              <span>What Happens Next</span>
            </div>
            <ul className="text-xs sm:text-sm text-[#5a4138] dark:text-slate-300 space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Our partnership team will review your organization profile and collaboration scope.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>We will follow up directly regarding next steps and potential partnership fit.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#006c4d] dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>All shared organization and client details remain confidential.</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full">
            <Link
              href="/"
              className="w-full sm:w-auto rounded-xl bg-[#ce4700] hover:bg-[#b83d00] px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#ce4700] focus:ring-offset-2 transition-all flex items-center justify-center gap-2"
            >
              <span>Return to OMNiGRC</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/become-a-partner"
              className="w-full sm:w-auto rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-950 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold text-[#0d1b36] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-navy-900 transition-all flex items-center justify-center gap-2"
            >
              <Handshake className="h-4 w-4 text-[#006c4d] dark:text-teal-400" aria-hidden="true" />
              <span>Partner Overview</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
