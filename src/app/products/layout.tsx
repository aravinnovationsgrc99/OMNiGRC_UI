import type { Metadata } from "next";
import { getServerI18n } from "@/i18n/server";
import { buildLocalizedMetadata } from "@/i18n/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, pathname, tPhrase } = await getServerI18n();
  return buildLocalizedMetadata({
    locale,
    pathname: pathname || "/products",
    titleOverride: tPhrase("Workflows"),
    descriptionOverride: tPhrase(
      "Unified GRC architecture for connected risk registers, asset inventory, control mapping, and continuous evidence readiness."
    ),
  });
}

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
