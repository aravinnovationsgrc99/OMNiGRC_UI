import type { Metadata } from "next";
import { resolveServerLocale } from "@/i18n/server";
import { buildLocalizedMetadata } from "@/i18n/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await resolveServerLocale();
  return buildLocalizedMetadata({ locale, pathname: "/how-it-works", routeKey: "howItWorks" });
}

export default function HowItWorksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
