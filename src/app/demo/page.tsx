"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  getStoredAttributionClient,
  extractCampaignParams,
  CampaignAttributionData
} from "@/lib/attribution";
import {
  resolveCampaign,
  CampaignContentConfig,
  GENERIC_DEMO_CONTENT,
} from "@/lib/campaigns";
import { markPendingDemoConversion } from "@/lib/google-ads";
import { useI18n } from "@/i18n/context";
import {
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldCheck,
  Network,
  Database,
  SlidersHorizontal,
  CalendarDays,
  Search,
  Link2,
  Map,
  Activity,
} from "lucide-react";

const DEMO_CHALLENGES = [
  {
    title: "Fragmented GRC information",
    description: "Connect risks, assets, controls and evidence instead of managing disconnected records.",
  },
  {
    title: "Limited inventory visibility",
    description: "Understand where assets and vendors sit within the organization's risk and compliance context.",
  },
  {
    title: "Repeated control mapping",
    description: "Reuse mapped controls across frameworks while keeping human approval mandatory.",
  },
  {
    title: "Unclear ownership",
    description: "Give compliance work clear owners, testing dates and a visible action trail.",
  },
];

const DEMO_PILLARS = [
  {
    title: "Risk Register",
    description: "Create and track risks with likelihood, impact, scoring, treatment and audit history.",
    icon: Network,
  },
  {
    title: "Asset & Inventory",
    description: "View assets, vendors and data relationships alongside associated risks and controls.",
    icon: Database,
  },
  {
    title: "Control Mapping",
    description: "Connect one control to multiple framework clauses with advisory AI and human review.",
    icon: SlidersHorizontal,
  },
  {
    title: "Compliance Board",
    description: "Organize ownership, testing frequency, deadlines and 30/60/90-day compliance activities.",
    icon: CalendarDays,
  },
];

function DemoPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t, tPhrase, isRtl } = useI18n();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    role: "GRC Lead",
    size: "50-200",
    message: "",
    agree: false,
    hp_field: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [activeCampaign, setActiveCampaign] = useState<CampaignContentConfig | null>(null);
  const [attribution, setAttribution] = useState<{
    utm_source: string;
    utm_medium: string;
    utm_campaign: string;
    utm_term: string;
    utm_content: string;
    gclid: string;
  }>({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    gclid: ""
  });

  // Load attribution data and resolve campaign context from URL params, referrer, and centralized cookie
  useEffect(() => {
    const stored = getStoredAttributionClient();
    const urlParams: CampaignAttributionData = extractCampaignParams(searchParams);

    setAttribution({
      utm_source: urlParams.utm_source || stored?.utm_source || "",
      utm_medium: urlParams.utm_medium || stored?.utm_medium || "",
      utm_campaign: urlParams.utm_campaign || stored?.utm_campaign || "",
      utm_term: urlParams.utm_term || stored?.utm_term || "",
      utm_content: urlParams.utm_content || stored?.utm_content || "",
      gclid: urlParams.gclid || stored?.gclid || ""
    });

    const resolved = resolveCampaign({
      searchParams,
      cookieAttribution: stored,
      referrer: typeof document !== "undefined" ? document.referrer : null,
    });
    setActiveCampaign(resolved);
  }, [searchParams]);

  const content = activeCampaign || GENERIC_DEMO_CONTENT;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSubmitted) return;
    setSubmitError("");
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) newErrors.name = t("forms.errors.nameRequired");

    // Corporate email validation (block free/personal email providers)
    const BLOCKED_PERSONAL_EMAIL_DOMAINS = new Set([
      "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "live.com", "msn.com",
      "yahoo.com", "ymail.com", "rocketmail.com", "yahoo.co.uk", "yahoo.co.in",
      "icloud.com", "me.com", "mac.com", "aol.com", "aim.com", "proton.me", "protonmail.com",
      "pm.me", "zoho.com", "zohomail.com", "mail.com", "gmx.com", "gmx.net", "yandex.com",
      "yandex.ru", "rediffmail.com", "tutanota.com", "tutamail.com", "fastmail.com", "hushmail.com", "inbox.com"
    ]);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailTrimmed = formData.email.trim().toLowerCase();
    const emailDomain = emailTrimmed.split("@")[1] || "";
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      newErrors.email = t("forms.errors.emailInvalid");
    } else if (BLOCKED_PERSONAL_EMAIL_DOMAINS.has(emailDomain)) {
      newErrors.email = t("forms.errors.emailCorporateOnly");
    }

    if (!formData.company.trim()) newErrors.company = t("forms.errors.companyRequired");

    // Mandatory phone number validation
    const phoneTrimmed = formData.phone.trim();
    const phoneDigits = phoneTrimmed.replace(/\D/g, "");
    const phonePattern = /^\+?[0-9\s\-().]{7,25}$/;
    if (!phoneTrimmed) {
      newErrors.phone = t("forms.errors.phoneRequired");
    } else if (!phonePattern.test(phoneTrimmed) || phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone = t("forms.errors.phoneInvalid");
    }

    if (!formData.agree) newErrors.agree = tPhrase("You must agree to the Privacy Policy");

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const sourcePage = activeCampaign ? `/demo?campaign=${activeCampaign.id}` : "/demo";
      const baseDetails = `Role: ${formData.role}, Size: ${formData.size}${formData.message ? `. Priorities: ${formData.message}` : ""}`;
      const composedMessage = activeCampaign
        ? `Campaign: ${activeCampaign.name} | ${baseDetails}`
        : baseDetails;

      const res = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          phone: formData.phone,
          message: composedMessage,
          request_type: "DEMO",
          source_page: sourcePage,
          campaign_name: activeCampaign?.name || undefined,
          hp_field: formData.hp_field,
          // Google Ads & UTM Attribution
          utm_source: attribution.utm_source || undefined,
          utm_medium: attribution.utm_medium || undefined,
          utm_campaign: attribution.utm_campaign || undefined,
          utm_term: attribution.utm_term || undefined,
          utm_content: attribution.utm_content || undefined,
          gclid: attribution.gclid || undefined
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit request");
      }

      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.setItem("omnigrc_last_demo_campaign", activeCampaign ? activeCampaign.id : "");
        } catch {
          // Ignore storage unavailability
        }
      }

      markPendingDemoConversion("/demo", data.submissionId);
      setIsSubmitted(true);
      router.push(activeCampaign ? `/thank-you?campaign=${activeCampaign.id}` : "/thank-you");
    } catch (err: any) {
      setSubmitError(err.message || "Failed to submit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-[#0d1b36] dark:text-slate-100 selection:bg-[#F15E1C]/20 selection:text-[#0d1b36] dark:selection:text-white dark:selection:bg-teal/30 antialiased flex flex-col justify-between">
      <Header />

      <main key={activeCampaign?.id || "generic"} className="flex-1 w-full pt-16">
        {/* HERO SECTION */}
        <section className="relative w-full overflow-hidden border-b border-[#E8C090]/70 bg-[#FFFDFB] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16 dark:border-navy-700/70 dark:bg-[#080E1B]">
          <div className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-[#F7D7B0]/35 blur-3xl" aria-hidden="true" />
          <div className="mx-auto max-w-7xl 2xl:max-w-[1600px]">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                {activeCampaign && (
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F15E1C]/30 bg-[#FFF1EB] px-3 py-1.5 text-xs font-semibold text-[#D4521A] dark:border-orange-800/40 dark:bg-orange-950/40 dark:text-[#FF7A3D]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#F15E1C]" />
                    <span>{activeCampaign.name}</span>
                  </div>
                )}
                {!activeCampaign && (
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C090] bg-[#F7D7B0]/50 px-3 py-1.5 text-xs font-semibold text-[#1B664B] dark:border-navy-700 dark:bg-navy-900">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#2E936F]" />
                    <span>Connected GRC walkthrough</span>
                  </div>
                )}
                <h1 className="max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight text-navy-900 sm:text-4xl lg:text-[2.75rem] dark:text-white">
                  {activeCampaign
                    ? content.heroHeading
                    : "See How OMNiGRC Connects Your Governance, Risk & Compliance Operations"}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {activeCampaign
                    ? content.heroDescription
                    : "Bring risk management, asset visibility, control mapping and compliance tracking into one connected operating experience."}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => document.getElementById("demo-request-form")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#F15E1C] px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#D4521A] active:scale-[0.99]"
                  >
                    Request a Demo
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#demo-capabilities"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#2E936F] bg-white px-5 text-sm font-bold text-[#1E6048] transition-colors hover:bg-[#E6F4EF] dark:border-emerald-700 dark:bg-navy-900 dark:text-emerald-300"
                  >
                    Explore Capabilities
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#E8C090] bg-white p-4 shadow-sm sm:p-5 dark:border-navy-700/80 dark:bg-[#0D1526]">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-navy-700">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#D4521A] dark:text-[#FF7A3D]">GRC operating view</p>
                      <p className="mt-1 text-sm font-bold text-navy-900 dark:text-white">Connected posture</p>
                    </div>
                    <span className="rounded-md border border-[#2E936F]/30 bg-[#E6F4EF] px-2 py-1 text-[10px] font-bold text-[#1B664B] dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">Overview</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 py-4">
                    {DEMO_PILLARS.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div key={pillar.title} className="rounded-xl border border-slate-200 bg-[#FFFDFB] p-3 dark:border-navy-700 dark:bg-navy-900/60">
                          <Icon className="h-4 w-4 text-[#F15E1C]" />
                          <p className="mt-2 text-xs font-bold text-navy-900 dark:text-white">{pillar.title}</p>
                        </div>
                      );
                    })}
                  </div>
                  <div className="rounded-xl border border-[#E8C090]/70 bg-[#F7D7B0]/25 p-3 dark:border-navy-700 dark:bg-navy-950">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">Connected activities</span>
                      <span className="font-mono font-bold text-[#2E936F]">30 / 60 / 90</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY OMNIGRC */}
        <section className="border-b border-[#E8C090]/70 bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 dark:border-navy-700/70 dark:bg-[#080E1B]">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1600px]">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4521A] dark:text-[#FF7A3D]">Why OMNiGRC</p>
              <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl dark:text-white">
                Replace fragmented GRC work with connected context
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                Bring the records your teams already need into a single, structured operating view.
              </p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DEMO_CHALLENGES.map((item, index) => (
                <div key={item.title} className="rounded-2xl border border-[#E8C090]/80 bg-[#FFFDFB] p-5 shadow-sm dark:border-navy-700/80 dark:bg-[#0D1526]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#F15E1C]/20 bg-[#FFF1EB] font-mono text-xs font-bold text-[#D4521A] dark:border-orange-800/40 dark:bg-orange-950/40 dark:text-[#FF7A3D]">
                    0{index + 1}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy-900 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CORE PRODUCT PILLARS */}
        <section id="demo-capabilities" className="scroll-mt-20 border-b border-[#E8C090]/70 bg-[#FFFDFB] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 dark:border-navy-700/70 dark:bg-transparent">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1600px]">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E936F] dark:text-emerald-400">What you can explore</p>
              <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl dark:text-white">
                Four connected GRC pillars
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {DEMO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex h-full flex-col rounded-2xl border border-[#E8C090]/80 bg-white p-5 shadow-sm dark:border-navy-700/80 dark:bg-[#0D1526]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2E936F]/25 bg-[#E6F4EF] text-[#2E936F] dark:border-emerald-800/40 dark:bg-emerald-950/40">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-navy-900 dark:text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* HOW OMNIGRC WORKS */}
        <section className="border-b border-[#E8C090]/70 bg-white px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 dark:border-navy-700/70 dark:bg-[#080E1B]">
          <div className="mx-auto max-w-7xl 2xl:max-w-[1600px]">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4521A] dark:text-[#FF7A3D]">How it works</p>
                <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl dark:text-white">One connected GRC approach</h2>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    { title: "Understand", description: "Identify assets, risks and compliance requirements.", icon: Search },
                    { title: "Connect", description: "Relate assets, risks and protective controls.", icon: Link2 },
                    { title: "Map", description: "Associate controls with framework requirements.", icon: Map },
                    { title: "Monitor", description: "Track owners, testing dates and overall progress.", icon: Activity },
                  ].map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-[#FFFDFB] p-4 dark:border-navy-700 dark:bg-[#0D1526]">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F7D7B0]/60 text-[#D4521A] dark:bg-navy-800 dark:text-[#FF7A3D]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Step 0{index + 1}</p>
                          <h3 className="mt-1 text-sm font-bold text-navy-900 dark:text-white">{step.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E936F] dark:text-emerald-400">After you request a demo</p>
                <h2 className="mt-2 text-xl font-bold text-navy-900 dark:text-white">What happens next</h2>
                <div className="mt-5 space-y-3">
                  {[
                    "Submit your organization and requirements.",
                    "The OMNiGRC team reviews the enquiry.",
                    "The team contacts you with relevant next steps.",
                    "A walkthrough is arranged around your priorities.",
                  ].map((step, index) => (
                    <div key={step} className="flex items-center gap-3 rounded-xl border border-[#E8C090]/70 bg-[#FFFDFB] px-4 py-3 dark:border-navy-700 dark:bg-[#0D1526]">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E6F4EF] font-mono text-[10px] font-bold text-[#1B664B] dark:bg-emerald-950 dark:text-emerald-300">0{index + 1}</span>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: INTAKE FORM & WALKTHROUGH SCOPE */}
        <section id="demo-request-form" className="scroll-mt-20 w-full bg-[#FFFDFB] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 border-b border-[#E8C090]/70 dark:border-navy-700/70 dark:bg-transparent">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Expectations & Benefits */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <div className="text-start">
                <h2 className="text-lg sm:text-2xl lg:text-3xl text-[#0d1b36] dark:text-white font-bold tracking-tight text-start">
                  {content.walkthroughTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#5a4138] dark:text-slate-400 mt-2 leading-relaxed text-start">
                  {content.walkthroughDescription}
                </p>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {content.highlights.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-navy-950/40 border border-[#E8C090]/80 dark:border-navy-700/60">
                    <div className="p-1 rounded-full bg-[#ffdbcf] dark:bg-orange-950/30 text-[#380d00] dark:text-orange-400 shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4 text-[#F15E1C]" />
                    </div>
                    <span className="text-[#0d1b36] dark:text-slate-200 text-xs font-semibold leading-relaxed text-start">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Product Truth Boundary Notice */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7D7B0]/25 dark:bg-navy-900 border border-[#E8C090]/80 dark:border-navy-700/60 flex items-start gap-3">
                <Lock className="h-5 w-5 text-[#b83d00] dark:text-[#F15E1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-start">
                  <p className="text-xs font-mono font-bold text-[#b83d00] dark:text-orange-400 uppercase mb-0.5">CONFIDENTIAL DEMO REQUEST</p>
                  <p className="text-xs text-[#5a4138] dark:text-slate-400 leading-relaxed text-start">
                    Your request details are used to arrange and prepare a relevant OMNiGRC product walkthrough.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Intake Form Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E8C090] dark:border-navy-700/60 bg-white dark:bg-navy-950/30 p-5 sm:p-6 md:p-8 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-start text-[#0d1b36] dark:text-white mb-2">
                  {activeCampaign ? content.formTitle : "Let's Explore OMNiGRC for Your Organization"}
                </h3>
                <p className="text-xs text-[#5a4138] dark:text-slate-400 mb-6 text-start">
                  {activeCampaign
                    ? content.formDescription
                    : "Tell us a little about your organization and compliance requirements. Our team will connect with you to arrange a relevant product walkthrough."}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4 text-start" noValidate>
                  {/* Anti-spam honeypot field (hidden from genuine users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="demo-hp-field">Leave blank</label>
                    <input
                      id="demo-hp-field"
                      type="text"
                      name="hp_field"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.hp_field}
                      onChange={(e) => setFormData({ ...formData, hp_field: e.target.value })}
                    />
                  </div>
                  {/* Google Ads & UTM Attribution Hidden Fields */}
                  <input type="hidden" name="campaign_name" value={activeCampaign?.name || ""} />
                  <input type="hidden" name="utm_source" value={attribution.utm_source} />
                  <input type="hidden" name="utm_medium" value={attribution.utm_medium} />
                  <input type="hidden" name="utm_campaign" value={attribution.utm_campaign} />
                  <input type="hidden" name="utm_term" value={attribution.utm_term} />
                  <input type="hidden" name="utm_content" value={attribution.utm_content} />
                  <input type="hidden" name="gclid" value={attribution.gclid} />

                  <div>
                    <label htmlFor="demo-name" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Full Name *</label>
                    <input
                      id="demo-name"
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        errors.name
                          ? "border-red-500 focus:ring-red-500"
                          : "border-slate-200 dark:border-navy-700/60 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-red-700 dark:text-red-400 mt-1 font-mono">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="demo-email" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Work Email *</label>
                    <input
                      id="demo-email"
                      type="email"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-red-500 focus:ring-red-500"
                          : "border-slate-200 dark:border-navy-700/60 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-red-700 dark:text-red-400 mt-1 font-mono">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="demo-company" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Company Name *</label>
                      <input
                        id="demo-company"
                        type="text"
                        placeholder="Company Inc."
                        value={formData.company}
                        onChange={(e) => {
                          setFormData({ ...formData, company: e.target.value });
                          if (errors.company) setErrors((prev) => ({ ...prev, company: "" }));
                        }}
                        className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                          errors.company
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 dark:border-navy-700/60 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                        }`}
                      />
                      {errors.company && <p className="text-[11px] text-red-700 dark:text-red-400 mt-1 font-mono">{errors.company}</p>}
                    </div>

                    <div>
                      <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Phone Number *</label>
                      <input
                        id="demo-phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                        }}
                        className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? "border-red-500 focus:ring-red-500"
                            : "border-slate-200 dark:border-navy-700/60 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                        }`}
                      />
                      {errors.phone && <p className="text-[11px] text-red-700 dark:text-red-400 mt-1 font-mono">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="demo-role" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Your Role</label>
                      <select
                        id="demo-role"
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 focus:border-[#F15E1C] focus:outline-none focus:ring-2 focus:ring-[#F15E1C]/20"
                      >
                        <option value="GRC Lead">GRC / Compliance Lead</option>
                        <option value="CISO">CISO / Head of Security</option>
                        <option value="CTO">CTO / Technical Founder</option>
                        <option value="IT Lead">IT / SecOps Manager</option>
                        <option value="MSSP Lead">MSSP Partner / Managed Lead</option>
                        <option value="Other">Other Role</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="demo-size" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Company Size</label>
                      <select
                        id="demo-size"
                        value={formData.size}
                        onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 focus:border-[#F15E1C] focus:outline-none focus:ring-2 focus:ring-[#F15E1C]/20"
                      >
                        <option value="<50">&lt; 50 employees</option>
                        <option value="50-200">50 - 200 employees</option>
                        <option value="200-500">200 - 500 employees</option>
                        <option value="500-1000">500 - 1000 employees</option>
                        <option value="1000+">1000+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="demo-message" className="block text-xs font-semibold text-[#0d1b36] dark:text-slate-300 mb-1">Target Frameworks or Priorities</label>
                    <textarea
                      id="demo-message"
                      rows={3}
                      placeholder={content.messagePlaceholder}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 dark:border-navy-700/60 bg-white dark:bg-navy-900 px-4 py-3 text-sm text-[#0d1b36] dark:text-slate-200 placeholder-slate-400 focus:border-[#F15E1C] focus:outline-none focus:ring-2 focus:ring-[#F15E1C]/20"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 pt-2">
                    <input
                      type="checkbox"
                      id="agree"
                      checked={formData.agree}
                      onChange={(e) => {
                        setFormData({ ...formData, agree: e.target.checked });
                        if (errors.agree) setErrors((prev) => ({ ...prev, agree: "" }));
                      }}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#ce4700] focus:ring-[#ce4700]"
                    />
                    <label htmlFor="agree" className="text-xs text-[#5a4138] dark:text-slate-400 leading-relaxed">
                      I agree to OMNiGRC&apos;s{" "}
                      <Link
                        href="/terms-of-service"
                        target="_blank"
                        className="text-[#b83d00] dark:text-orange-400 underline font-semibold hover:text-[#ce4700] transition-colors"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        className="text-[#b83d00] dark:text-orange-400 underline font-semibold hover:text-[#ce4700] transition-colors"
                      >
                        Privacy Policy
                      </Link>
                      . My information will remain confidential.
                    </label>
                  </div>
                  {errors.agree && <p className="text-[11px] text-red-700 dark:text-red-400 font-mono">{errors.agree}</p>}
                  {submitError && <p className="text-xs text-red-700 dark:text-red-400 font-mono mt-1">{submitError}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className="w-full rounded-xl bg-[#F15E1C] py-3.5 sm:py-4 px-4 text-sm sm:text-base font-bold text-white shadow-sm hover:bg-[#D4521A] transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>
                      {isSubmitting || isSubmitted
                        ? t("common.submitting")
                        : tPhrase("Request Demo Walkthrough")}
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 rtl-mirror" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#FFFDFB] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16 dark:bg-[#080E1B]">
          <div className="mx-auto max-w-4xl rounded-2xl border border-[#E8C090] bg-white px-5 py-8 text-center shadow-sm sm:px-8 dark:border-navy-700 dark:bg-[#0D1526]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2E936F] dark:text-emerald-400">Start the conversation</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-white">Ready to See OMNiGRC in Action?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Explore how connected GRC operations could support your organization&apos;s risk, compliance and operational priorities.
            </p>
            <button
              type="button"
              onClick={() => document.getElementById("demo-request-form")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#F15E1C] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#D4521A]"
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function DemoPage() {
  return (
    <Suspense fallback={null}>
      <DemoPageContent />
    </Suspense>
  );
}
