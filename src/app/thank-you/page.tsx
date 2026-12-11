import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThankYouConversionTracker } from "@/components/analytics/ThankYouConversionTracker";
import { ThankYouContent } from "@/components/analytics/ThankYouContent";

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

        <Suspense fallback={null}>
          <ThankYouContent />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}
