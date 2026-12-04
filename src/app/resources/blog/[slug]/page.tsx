import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getPostBySlug, getAllPosts } from "@/lib/blog-storage";
import { MarkdownRenderer } from "@/components/blog/MarkdownRenderer";
import { Clock, Calendar, ArrowLeft, ArrowRight, User, Tag, Share2, Sparkles, BookOpen } from "lucide-react";

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug, false);

  if (!post) {
    return {
      title: "Article Not Found | OMNiGRC Blog",
      description: "The requested blog post could not be found."
    };
  }

  const canonicalUrl = `https://omnigrc.co/resources/blog/${post.slug}`;
  const rawImage = post.ogImage || post.coverImage;
  const normalizedImageUrl = rawImage
    ? (() => {
        try {
          return encodeURI(decodeURI(rawImage));
        } catch {
          return encodeURI(rawImage);
        }
      })()
    : undefined;

  return {
    title: post.seoTitle || `${post.title} | OMNiGRC Blog`,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: post.title,
      description: post.seoDescription || post.excerpt,
      url: canonicalUrl,
      siteName: "OMNiGRC",
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author?.name || "OMNiGRC Editorial Team"],
      images: normalizedImageUrl ? [{ url: normalizedImageUrl, alt: post.coverImageAlt || post.title }] : []
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.seoDescription || post.excerpt,
      images: normalizedImageUrl ? [normalizedImageUrl] : []
    }
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const post = await getPostBySlug(params.slug, false);

  if (!post) {
    notFound();
  }

  // Get related articles (same category or recent, excluding current)
  const allPosts = await getAllPosts(false);
  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id)
    .sort((a, b) => (a.category === post.category ? -1 : 1))
    .slice(0, 2);

  const canonicalUrl = `https://omnigrc.co/resources/blog/${post.slug}`;
  const normalizedCoverImage = post.coverImage
    ? (() => {
        try {
          return encodeURI(decodeURI(post.coverImage));
        } catch {
          return encodeURI(post.coverImage);
        }
      })()
    : undefined;
  const hasInlineCoverImage = Boolean(
    post.coverImage &&
      (() => {
        try {
          return decodeURIComponent(post.content).includes(decodeURIComponent(post.coverImage));
        } catch {
          return post.content.includes(post.coverImage);
        }
      })()
  );

  const authorName = post.author?.name || "OMNiGRC Editorial Team";
  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    ...(normalizedCoverImage ? { image: [`https://omnigrc.co${normalizedCoverImage}`] } : {}),
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt || post.publishedAt || post.createdAt,
    author: {
      "@type": authorName.includes("OMNiGRC") ? "Organization" : "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "OMNiGRC",
      url: "https://omnigrc.co",
    },
    articleSection: post.category,
    keywords: Array.isArray(post.tags) ? post.tags.join(", ") : undefined,
  };

  return (
    <div className="min-h-screen bg-transparent text-[#0d1b36] dark:text-slate-100 selection:bg-[#F15E1C]/20 selection:text-[#0d1b36] dark:selection:text-white dark:selection:bg-teal/30 antialiased flex flex-col justify-between">
      <Header />

      <main className="flex-1 w-full pt-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
        />
        {/* ARTICLE HEADER / HERO WITH MESH GRID */}
        <section className="relative w-full px-4 sm:px-6 lg:px-8 py-space-section overflow-hidden border-b border-slate-200 dark:border-navy-700/60 bg-grid-mesh-adaptive">
          <div className="w-full max-w-4xl mx-auto">
            {/* Breadcrumb Navigation */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <Link
                href="/resources/blog"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F15E1C] dark:text-orange-400 hover:text-[#ce4700] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Blog</span>
              </Link>

              <span className="px-3 py-1 rounded-full bg-[#ffdbcf] dark:bg-orange-950/40 text-[#F15E1C] dark:text-orange-400 font-mono text-xs font-bold uppercase tracking-wider">
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-[26px] min-[360px]:text-[27px] sm:text-4xl lg:text-5xl font-extrabold text-[#0d1b36] dark:text-white tracking-tight leading-tight mb-6 [text-wrap:balance]">
              {post.slug === "unified-control-mapping-soc2-iso27001-nist" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Unified Control Mapping:</span>
                    <span className="block">Eliminating Compliance</span>
                    <span className="block">Duplication Across SOC 2,</span>
                    <span className="block">ISO 27001, and NIST CSF</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "5x5-asset-risk-scoring-methodology" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Practical 5x5 Asset Risk</span>
                    <span className="block">Scoring: Bridging Asset</span>
                    <span className="block">Discovery and Risk Governance</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "ai-governance-human-in-the-loop-compliance" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">AI Assists, Humans Decide:</span>
                    <span className="block">Building Responsible AI</span>
                    <span className="block">Governance Workflows</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "how-to-build-effective-cybersecurity-risk-register" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">How to Build an Effective</span>
                    <span className="block">Cybersecurity Risk Register</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "why-grc-matters-for-modern-businesses" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Why GRC Matters for</span>
                    <span className="block">Modern Businesses</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "compliance-vs-pre-audit-preparation-what-businesses-need-to-know" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Compliance vs. Pre-Audit</span>
                    <span className="block">Preparation: What Businesses</span>
                    <span className="block">Need to Know</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "why-banking-risk-management-needs-more-than-fraud-detection" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Why Banking Risk</span>
                    <span className="block">Management Needs More</span>
                    <span className="block">Than Fraud Detection</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "how-to-build-an-effective-grc-framework-for-your-business" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">How to Build an Effective</span>
                    <span className="block">GRC Framework</span>
                    <span className="block">for Your Business</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "soc-2-type-i-vs-type-ii-which-report-will-your-buyers-actually-accept" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">SOC 2 Type I vs Type II:</span>
                    <span className="block">Which Report Will Your</span>
                    <span className="block">Buyers Actually Accept?</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "policy-management-in-grc-from-document-creation-to-employee-acknowledgement" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Policy Management in GRC:</span>
                    <span className="block">From Document Creation to</span>
                    <span className="block">Employee Acknowledgement</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "how-to-write-an-iso-27001-statement-of-applicability-that-passes-audit" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">How to Write an ISO 27001</span>
                    <span className="block">Statement of Applicability</span>
                    <span className="block">That Passes Audit</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "difference-between-soc-2-type-1-and-type-2-which-is-right-for-your-business" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Difference Between SOC 2 Type 1</span>
                    <span className="block">and Type 2: Which Is Right</span>
                    <span className="block">for Your Business?</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "audit-readiness-in-4-steps-risk-controls-testing-and-evidence" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Audit Readiness in 4 Steps:</span>
                    <span className="block">Risk, Controls, Testing</span>
                    <span className="block">and Evidence</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : post.slug === "audit-evidence-collection-how-to-stop-chasing-screenshots-48-hours-before-the-audit" ? (
                <>
                  <span className="sm:hidden block">
                    <span className="block">Audit Evidence Collection:</span>
                    <span className="block">How to Stop Chasing Screenshots</span>
                    <span className="block">48 Hours Before the Audit</span>
                  </span>
                  <span className="hidden sm:inline">{post.title}</span>
                </>
              ) : (
                post.title
              )}
            </h1>

            {/* Excerpt */}
            <p className="text-base sm:text-xl text-[#5a4138] dark:text-slate-300 font-medium leading-relaxed mb-8 text-left break-words">
              {post.excerpt}
            </p>

            {/* Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200/80 dark:border-navy-700/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ffdbcf] dark:bg-orange-950/60 text-[#F15E1C] flex items-center justify-center font-bold text-sm shadow-sm">
                  {post.author?.name?.[0] || "O"}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0d1b36] dark:text-white leading-none">
                    {post.author?.name || "OMNiGRC Editorial Team"}
                  </p>
                  <p className="text-xs text-[#5a4138] dark:text-slate-400 mt-1">
                    {post.author?.role || "Compliance & Risk Operations"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-[#5a4138] dark:text-slate-400 font-medium">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#F15E1C]" />
                  <span>
                    {new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric"
                    })}
                  </span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#F15E1C]" />
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COVER IMAGE & ARTICLE BODY */}
        <section className="w-full bg-white dark:bg-[#0A111F] px-4 sm:px-6 lg:px-8 py-space-section">
          <div className="w-full max-w-4xl mx-auto">
            {/* Cover Image */}
            {post.coverImage && !hasInlineCoverImage && (
              <div className="relative w-full aspect-[16/9] max-h-[520px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg sm:shadow-xl mb-8 sm:mb-12 border border-slate-200 dark:border-navy-700/80 bg-slate-50 dark:bg-navy-950/60">
                <img
                  src={post.coverImage}
                  alt={post.coverImageAlt || post.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}

            {/* Markdown Body */}
            <article className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
              <MarkdownRenderer content={post.content} />
            </article>

            {/* Tags section */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 pt-6 border-t border-slate-200 dark:border-navy-700 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1 mr-2">
                  <Tag className="w-3.5 h-3.5 text-[#F15E1C]" /> Tagged:
                </span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#faf8ff] dark:bg-navy-950 text-[#0d1b36] dark:text-slate-300 border border-slate-300 dark:border-navy-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Product Narrative Callout */}
            <div className="my-10 sm:my-12 p-5 sm:p-7 md:p-space-card rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#ffdbcf]/40 to-[#f1f3ff] dark:from-navy-900 dark:to-navy-950 border border-[#F15E1C]/30 dark:border-orange-500/30 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-[#F15E1C] text-white shrink-0 hidden sm:block">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="w-full">
                  <span className="font-mono text-2xs sm:text-xs font-bold text-[#F15E1C] uppercase tracking-wider block mb-1.5">
                    APPLY THIS IN OMNIGRC
                  </span>
                  <h3 className="text-base min-[360px]:text-[17px] min-[400px]:text-lg sm:text-xl font-bold text-[#0d1b36] dark:text-white mb-2.5 leading-snug tracking-tight text-left [text-wrap:balance]">
                    <span className="sm:inline block">Automate control crosswalks and</span>{" "}
                    <span className="sm:inline block">continuous evidence collection.</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5a4138] dark:text-slate-300 mb-5 sm:mb-6 leading-relaxed text-left">
                    OMNiGRC provides dedicated application tenant isolation, structured evidence indexing, and AI-assisted crosswalks with mandatory human approval.
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/demo"
                      className="w-full sm:w-auto text-center px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#F15E1C] hover:bg-[#ce4700] transition-colors shadow-sm"
                    >
                      Request Interactive Demo
                    </Link>
                    <Link
                      href="/products/control-mapping"
                      className="w-full sm:w-auto text-center px-5 py-2.5 rounded-xl text-xs font-bold text-[#0d1b36] dark:text-white bg-white dark:bg-navy-800 border border-slate-300 dark:border-navy-700 hover:border-[#F15E1C] transition-colors"
                    >
                      Explore Control Mapping Module
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
              <div className="mt-16 pt-10 border-t border-slate-200 dark:border-navy-700">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-[#0d1b36] dark:text-white">Related Articles</h3>
                  <Link
                    href="/resources/blog"
                    className="text-xs font-bold text-[#F15E1C] hover:underline flex items-center gap-1"
                  >
                    <span>View all articles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedPosts.map((rel) => (
                    <div
                      key={rel.id}
                      className="p-space-card rounded-2xl bg-[#faf8ff] dark:bg-navy-950/60 border border-slate-300 dark:border-navy-700/60 hover:border-[#F15E1C]/40 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <span className="px-2.5 py-0.5 rounded bg-white dark:bg-navy-900 text-[#0d1b36] dark:text-slate-300 font-mono text-[10px] font-bold uppercase border border-slate-300 dark:border-navy-700 inline-block mb-3">
                          {rel.category}
                        </span>
                        <h4 className="text-base font-bold text-[#0d1b36] dark:text-white hover:text-[#F15E1C] transition-colors mb-2">
                          <Link href={`/resources/blog/${rel.slug}`}>{rel.title}</Link>
                        </h4>
                        <p className="text-xs text-[#5a4138] dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                          {rel.excerpt}
                        </p>
                      </div>

                      <Link
                        href={`/resources/blog/${rel.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#F15E1C] hover:translate-x-1 transition-transform"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
