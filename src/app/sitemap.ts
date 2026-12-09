import { MetadataRoute } from "next";
import posts from "@/data/posts.json";
import { FRAMEWORKS } from "@/lib/frameworks";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://omnigrc.co";
  const now = new Date();

  // Core static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/about-us`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/how-it-works`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/contact-us`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/demo`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/become-a-partner`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/trust`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/trust-vault`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms-of-service`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },

    // Compliance & Landing pages
    { url: `${baseUrl}/compliance`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lp/iso-27001`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lp/iso-42001`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lp/soc-2`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lp/gdpr`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lp/dpdp-compliance`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/lp/hipaa`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },

    // Frameworks hub
    { url: `${baseUrl}/frameworks`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },

    // Products
    { url: `${baseUrl}/products/risk-register`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/asset-inventory`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/control-mapping`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/compliance-board`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/audits`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/policies`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/evidence`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/remediation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/vendors`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products/vulnerabilities`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Solutions
    { url: `${baseUrl}/solutions/lean-security-teams`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/solutions/security-leaders`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/solutions/compliance-managers`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/solutions/mssp`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/solutions/saas-growing-organizations`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // Resources & Blog hub
    { url: `${baseUrl}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/resources/blog`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
  ];

  // Dynamic framework pages
  const frameworkRoutes: MetadataRoute.Sitemap = FRAMEWORKS.map((f) => ({
    url: `${baseUrl}/frameworks/${f.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Dynamic blog articles (all 15 posts)
  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter((p) => p.status === "PUBLISHED")
    .map((p) => ({
      url: `${baseUrl}/resources/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt || p.publishedAt || now),
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  return [...staticRoutes, ...frameworkRoutes, ...blogRoutes];
}
