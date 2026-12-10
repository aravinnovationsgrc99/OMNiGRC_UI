import { MetadataRoute } from "next";
import posts from "@/data/posts.json";
import { FRAMEWORKS } from "@/lib/frameworks";
import { SUPPORTED_LOCALES } from "@/i18n/config";
import { buildLanguageAlternates } from "@/i18n/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://omnigrc.co";
  const now = new Date();

  const buildLocalizedEntries = (
    unlocalizedPath: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
    lastModified: Date = now
  ): MetadataRoute.Sitemap => {
    const languages = buildLanguageAlternates(unlocalizedPath);
    const normalizedPath = unlocalizedPath === "/" ? "" : unlocalizedPath;
    const baseEntry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}${normalizedPath || "/"}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    };

    const localeEntries: MetadataRoute.Sitemap = SUPPORTED_LOCALES.filter((l) => l !== "en").map(
      (loc) => ({
        url: `${baseUrl}/${loc}${normalizedPath}`,
        lastModified,
        changeFrequency,
        priority: Math.max(0.2, Math.round((priority - 0.05) * 100) / 100),
        alternates: { languages },
      })
    );

    return [baseEntry, ...localeEntries];
  };

  const staticPaths: {
    path: string;
    freq: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", freq: "weekly", priority: 1.0 },
    { path: "/about-us", freq: "monthly", priority: 0.8 },
    { path: "/how-it-works", freq: "weekly", priority: 0.8 },
    { path: "/pricing", freq: "weekly", priority: 0.8 },
    { path: "/contact-us", freq: "monthly", priority: 0.8 },
    { path: "/demo", freq: "weekly", priority: 0.9 },
    { path: "/become-a-partner", freq: "monthly", priority: 0.7 },
    { path: "/trust", freq: "monthly", priority: 0.7 },
    { path: "/trust-vault", freq: "monthly", priority: 0.7 },
    { path: "/privacy-policy", freq: "yearly", priority: 0.3 },
    { path: "/terms-of-service", freq: "yearly", priority: 0.3 },
    { path: "/compliance", freq: "weekly", priority: 0.9 },
    { path: "/lp/iso-27001", freq: "weekly", priority: 0.9 },
    { path: "/lp/iso-42001", freq: "weekly", priority: 0.9 },
    { path: "/lp/soc-2", freq: "weekly", priority: 0.9 },
    { path: "/lp/gdpr", freq: "weekly", priority: 0.9 },
    { path: "/lp/dpdp-compliance", freq: "weekly", priority: 0.9 },
    { path: "/lp/hipaa", freq: "weekly", priority: 0.9 },
    { path: "/frameworks", freq: "weekly", priority: 0.8 },
    { path: "/products/risk-register", freq: "monthly", priority: 0.8 },
    { path: "/products/asset-inventory", freq: "monthly", priority: 0.8 },
    { path: "/products/control-mapping", freq: "monthly", priority: 0.8 },
    { path: "/products/compliance-board", freq: "monthly", priority: 0.8 },
    { path: "/products/audits", freq: "monthly", priority: 0.8 },
    { path: "/products/policies", freq: "monthly", priority: 0.8 },
    { path: "/products/evidence", freq: "monthly", priority: 0.8 },
    { path: "/products/remediation", freq: "monthly", priority: 0.8 },
    { path: "/products/vendors", freq: "monthly", priority: 0.8 },
    { path: "/products/vulnerabilities", freq: "monthly", priority: 0.8 },
    { path: "/solutions/lean-security-teams", freq: "monthly", priority: 0.8 },
    { path: "/solutions/security-leaders", freq: "monthly", priority: 0.8 },
    { path: "/solutions/compliance-managers", freq: "monthly", priority: 0.8 },
    { path: "/solutions/mssp", freq: "monthly", priority: 0.8 },
    { path: "/solutions/saas-growing-organizations", freq: "monthly", priority: 0.8 },
    { path: "/resources", freq: "weekly", priority: 0.7 },
    { path: "/resources/blog", freq: "daily", priority: 0.8 },
  ];

  const staticRoutes = staticPaths.flatMap((item) =>
    buildLocalizedEntries(item.path, item.freq, item.priority)
  );

  const frameworkRoutes = FRAMEWORKS.flatMap((f) =>
    buildLocalizedEntries(`/frameworks/${f.slug}`, "weekly", 0.85)
  );

  const blogRoutes = posts
    .filter((p) => p.status === "PUBLISHED")
    .flatMap((p) =>
      buildLocalizedEntries(
        `/resources/blog/${p.slug}`,
        "monthly",
        0.75,
        new Date(p.updatedAt || p.publishedAt || now)
      )
    );

  return [...staticRoutes, ...frameworkRoutes, ...blogRoutes];
}
