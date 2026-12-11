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
} from "lucide-react";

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
        <section className="relative w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-4 sm:pb-8 md:pb-12 overflow-hidden border-b border-slate-200 dark:border-navy-700/60 bg-grid-mesh-adaptive">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#ffdbcf]/30 rounded-full blur-3xl pointer-events-none -z-10 ambient-motion-1" />

          <div className="max-w-7xl mx-auto text-center">
            {activeCampaign && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffdbcf]/70 dark:bg-orange-950/40 border border-[#F15E1C]/30 text-[#b83d00] dark:text-orange-300 text-xs font-semibold mb-3 sm:mb-4">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F15E1C]" />
                <span>{activeCampaign.name}</span>
              </div>
            )}

            <h1 className="max-w-4xl text-2xl min-[360px]:text-3xl sm:text-4xl lg:text-5xl text-[#0d1b36] dark:text-white font-extrabold tracking-tight mx-auto mb-3 sm:mb-6 text-center leading-tight">
              {content.heroHeading}
            </h1>

            <p className="max-w-3xl text-sm sm:text-base lg:text-lg text-[#5a4138] dark:text-slate-300 font-medium mx-auto mb-1 sm:mb-4 leading-relaxed text-center">
              {content.heroDescription}
            </p>
          </div>
        </section>

        {/* SECTION: INTAKE FORM & WALKTHROUGH SCOPE */}
        <section className="w-full bg-transparent px-4 sm:px-6 lg:px-8 pt-4 sm:pt-10 md:pt-14 pb-8 sm:pb-12 md:pb-16 border-b border-slate-200 dark:border-navy-700/60">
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
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#f1f3ff] dark:bg-navy-950/40 border border-slate-300 dark:border-navy-700/60">
                    <div className="p-1 rounded-full bg-[#ffdbcf] dark:bg-orange-950/30 text-[#380d00] dark:text-orange-400 shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4 text-[#F15E1C]" />
                    </div>
                    <span className="text-[#0d1b36] dark:text-slate-200 text-xs font-semibold leading-relaxed text-start">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Product Truth Boundary Notice */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#faf8ff] dark:bg-navy-900 border border-slate-300 dark:border-navy-700/60 flex items-start gap-3">
                <Lock className="h-5 w-5 text-[#b83d00] dark:text-[#F15E1C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-start">
                  <p className="text-xs font-mono font-bold text-[#b83d00] dark:text-orange-400 uppercase mb-0.5">CONFIDENTIAL &amp; TENANT ISOLATED</p>
                  <p className="text-xs text-[#5a4138] dark:text-slate-400 leading-relaxed text-start">
                    Your request details remain confidential. OMNiGRC adheres strictly to application-level tenant isolation and data minimization standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Intake Form Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-300 dark:border-navy-700/60 bg-[#f1f3ff] dark:bg-navy-950/30 p-5 sm:p-6 md:p-8 shadow-xl">
                <h3 className="text-xl sm:text-2xl font-bold text-start text-[#0d1b36] dark:text-white mb-2">{content.formTitle}</h3>
                <p className="text-xs text-[#5a4138] dark:text-slate-400 mb-6 text-start">{content.formDescription}</p>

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
                    className="w-full rounded-xl bg-gradient-to-r from-[#ce4700] to-[#b83d00] py-3.5 sm:py-4 px-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#F15E1C]/25 hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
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
