import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FRAMEWORKS, getFrameworkBySlug, type Framework } from "@/lib/frameworks";
import { ChevronRight } from "lucide-react";
import { Iso27001GuideView } from "@/components/frameworks/views/Iso27001GuideView";
import { Iso42001GuideView } from "@/components/frameworks/views/Iso42001GuideView";
import { Soc2GuideView } from "@/components/frameworks/views/Soc2GuideView";
import { GdprGuideView } from "@/components/frameworks/views/GdprGuideView";
import { DpdpGuideView } from "@/components/frameworks/views/DpdpGuideView";
import { HipaaGuideView } from "@/components/frameworks/views/HipaaGuideView";
import { getServerI18n } from "@/i18n/server";
import { buildLocalizedMetadata } from "@/i18n/seo";

export async function generateStaticParams() {
  return FRAMEWORKS.map((fw) => ({
    slug: fw.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { locale, tPhrase } = await getServerI18n();
  const fw = getFrameworkBySlug(params.slug);
  if (!fw) {
    return buildLocalizedMetadata({
      locale,
      pathname: `/frameworks/${params.slug}`,
      titleOverride: tPhrase("Framework Guide"),
      descriptionOverride: tPhrase("Substantive educational and operational governance framework guides."),
    });
  }

  return buildLocalizedMetadata({
    locale,
    pathname: `/frameworks/${fw.slug}`,
    titleOverride: `${fw.name} | ${tPhrase(fw.subtitle)}`,
    descriptionOverride: tPhrase(fw.desc),
  });
}

function renderFrameworkView(fw: Framework) {
  switch (fw.code) {
    case "ISO27001":
      return <Iso27001GuideView fw={fw} />;
    case "ISO42001":
      return <Iso42001GuideView fw={fw} />;
    case "SOC2":
      return <Soc2GuideView fw={fw} />;
    case "GDPR":
      return <GdprGuideView fw={fw} />;
    case "DPDP":
      return <DpdpGuideView fw={fw} />;
    case "HIPAA":
      return <HipaaGuideView fw={fw} />;
  }
}

export default function FrameworkDetailPage({ params }: { params: { slug: string } }) {
  const fw = getFrameworkBySlug(params.slug);

  if (!fw) {
    notFound();
  }

  const shellBg = "bg-white dark:bg-stone-950";

  return (
    <div
      className={`min-h-screen ${shellBg} text-stone-900 dark:text-stone-100 selection:bg-[#f7d7b0] selection:text-stone-950 antialiased flex flex-col justify-between`}
    >
      <Header />

      <main className={`flex-1 w-full pt-16 ${shellBg}`}>
        {/* BREADCRUMB */}
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-3 border-b border-stone-200 dark:border-stone-800">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-stone-600 dark:text-stone-400"
          >
            <Link href="/" className="hover:text-[#b8451a] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <Link href="/frameworks" className="hover:text-[#b8451a] transition-colors">
              Frameworks
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="text-stone-900 dark:text-white font-semibold">{fw.name}</span>
          </nav>
        </div>

        {renderFrameworkView(fw)}
      </main>

      <Footer />
    </div>
  );
}
