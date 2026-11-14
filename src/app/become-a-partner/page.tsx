import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PartnerPageClient } from "@/components/partner/PartnerPageClient";

export const metadata: Metadata = {
  title: "Become an OMNiGRC Partner | Build Together, Grow Together",
  description:
    "Partner with OMNiGRC to deliver connected governance, risk and compliance solutions. Explore partnership opportunities and start a conversation with our team.",
  openGraph: {
    title: "Become an OMNiGRC Partner | Build Together, Grow Together",
    description:
      "Partner with OMNiGRC to deliver connected governance, risk and compliance solutions. Explore partnership opportunities and start a conversation with our team.",
    url: "https://omnigrc.co/become-a-partner",
    siteName: "OMNiGRC",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Become an OMNiGRC Partner | Build Together, Grow Together",
    description:
      "Partner with OMNiGRC to deliver connected governance, risk and compliance solutions. Explore partnership opportunities and start a conversation with our team.",
  },
};

export default function BecomeAPartnerPage() {
  return (
    <div className="min-h-screen bg-transparent text-[#0d1b36] dark:text-slate-100 selection:bg-[#F15E1C]/20 selection:text-[#0d1b36] dark:selection:text-white dark:selection:bg-teal/30 antialiased flex flex-col justify-between">
      <Header />
      <main className="flex-1 w-full pt-16">
        <PartnerPageClient />
      </main>
      <Footer />
    </div>
  );
}

