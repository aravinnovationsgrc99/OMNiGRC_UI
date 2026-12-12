import React from "react";
import type { Metadata } from "next";
import { resolveServerLocale } from "@/i18n/server";
import { buildLocalizedMetadata } from "@/i18n/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PartnerPageClient } from "@/components/partner/PartnerPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await resolveServerLocale();
  return buildLocalizedMetadata({
    locale,
    pathname: "/become-a-partner",
    routeKey: "partner",
  });
}

export default function BecomeAPartnerPage() {
  return (
    <div className="min-h-screen bg-[#FFFDFB] text-[#0d1b36] dark:bg-[#0A111F] dark:text-slate-100 selection:bg-[#F15E1C]/20 selection:text-[#0d1b36] dark:selection:text-white dark:selection:bg-[#2E936F]/30 antialiased flex flex-col justify-between">
      <Header />
      <main className="flex-1 w-full pt-16">
        <PartnerPageClient />
      </main>
      <Footer />
    </div>
  );
}

