"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Lock,
  ArrowRight,
  Send,
  Building2,
  Mail,
  User,
  Briefcase,
  Globe,
  Sparkles,
  HelpCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import {
  PARTNERSHIP_TYPES,
  CUSTOMER_BASE_RANGES,
  PartnershipType,
  CustomerBaseRange,
} from "@/lib/partnership-enquiries";
import {
  getStoredAttributionClient,
  extractCampaignParams,
  CampaignAttributionData,
} from "@/lib/attribution";

interface PartnerFormProps {
  initialType?: string;
}

export const PartnerForm: React.FC<PartnerFormProps> = ({ initialType }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    businessEmail: "",
    companyName: "",
    jobTitle: "",
    country: "",
    partnershipType: initialType || "Consulting & Advisory Partner",
    companyWebsite: "",
    customerBase: "",
    partnershipInterest: "",
    additionalMessage: "",
    hpField: "", // Anti-spam honeypot
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Attribution parameters (UTM & GCLID)
  const [attribution, setAttribution] = useState<CampaignAttributionData>({});

  useEffect(() => {
    if (initialType) {
      setFormData((prev) => ({ ...prev, partnershipType: initialType }));
    }
  }, [initialType]);

  useEffect(() => {
    const stored = getStoredAttributionClient();
    let urlParams: CampaignAttributionData = {};
    if (typeof window !== "undefined") {
      urlParams = extractCampaignParams(new URLSearchParams(window.location.search));
    }

    setAttribution({
      utm_source: urlParams.utm_source || stored?.utm_source || undefined,
      utm_medium: urlParams.utm_medium || stored?.utm_medium || undefined,
      utm_campaign: urlParams.utm_campaign || stored?.utm_campaign || undefined,
      utm_term: urlParams.utm_term || stored?.utm_term || undefined,
      utm_content: urlParams.utm_content || stored?.utm_content || undefined,
      gclid: urlParams.gclid || stored?.gclid || undefined,
    });
  }, []);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    // Corporate email validation
    const BLOCKED_PERSONAL_DOMAINS = new Set([
      "gmail.com",
      "googlemail.com",
      "outlook.com",
      "hotmail.com",
      "live.com",
      "msn.com",
      "yahoo.com",
      "ymail.com",
      "rocketmail.com",
      "yahoo.co.uk",
      "yahoo.co.in",
      "icloud.com",
      "me.com",
      "mac.com",
      "aol.com",
      "aim.com",
      "proton.me",
      "protonmail.com",
      "pm.me",
      "zoho.com",
      "zohomail.com",
      "mail.com",
      "gmx.com",
      "gmx.net",
      "yandex.com",
      "yandex.ru",
      "rediffmail.com",
      "tutanota.com",
      "tutamail.com",
      "fastmail.com",
      "hushmail.com",
      "inbox.com",
    ]);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailTrimmed = formData.businessEmail.trim().toLowerCase();
    const emailDomain = emailTrimmed.split("@")[1] || "";

    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      newErrors.businessEmail = "A valid business email address is required";
    } else if (BLOCKED_PERSONAL_DOMAINS.has(emailDomain)) {
      newErrors.businessEmail =
        "Please use a business or work email address (personal providers like Gmail, Yahoo, and Outlook are not accepted).";
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company or organization name is required";
    }

    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = "Job title or designation is required";
    }

    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    }

    if (!formData.partnershipType) {
      newErrors.partnershipType = "Please select a partnership category";
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/partnership-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: formData.fullName,
          business_email: formData.businessEmail,
          company_name: formData.companyName,
          job_title: formData.jobTitle,
          country: formData.country,
          partnership_type: formData.partnershipType,
          company_website: formData.companyWebsite || undefined,
          customer_base: formData.customerBase || undefined,
          partnership_interest: formData.partnershipInterest || undefined,
          additional_message: formData.additionalMessage || undefined,
          hp_field: formData.hpField || undefined,
          // Attribution
          utm_source: attribution.utm_source,
          utm_medium: attribution.utm_medium,
          utm_campaign: attribution.utm_campaign,
          utm_term: attribution.utm_term,
          utm_content: attribution.utm_content,
          gclid: attribution.gclid,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to submit enquiry. Please try again.");
      }

      // Safe non-PII Google conversion event dispatch upon verified API acceptance
      if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
        try {
          (window as any).gtag("event", "generate_lead", {
            event_category: "Lead Generation",
            event_label: "Partnership Enquiry Form",
            source_page: "/become-a-partner",
            value: 1,
          });

          const adsTagId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "AW-18503231155";
          const adsConversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
          if (adsConversionLabel) {
            (window as any).gtag("event", "conversion", {
              send_to: `${adsTagId}/${adsConversionLabel}`,
              value: 1.0,
              currency: "INR",
              source_page: "/become-a-partner",
            });
          }
        } catch (trackingErr) {
          console.warn("Analytics event dispatch notice:", trackingErr);
        }
      }

      router.push("/thank-you");
    } catch (err: any) {
      setSubmitError(err.message || "An error occurred while submitting your enquiry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="partner-form"
      className="relative w-full py-12 sm:py-16 lg:py-24 bg-transparent transition-colors duration-300"
    >
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/90 dark:border-navy-700/80 bg-white/95 dark:bg-[#0D1526]/95 p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-xl">
          
          {/* Success Screen */}
          {isSuccess ? (
            <div className="py-8 sm:py-12 text-center space-y-6 max-w-lg mx-auto">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#E6F4EF] dark:bg-emerald-950/60 text-[#2E936F] dark:text-emerald-400 mx-auto flex items-center justify-center border-2 border-[#2E936F]/40 shadow-lg">
                <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white tracking-tight">
                  Thank You for Your Interest!
                </h3>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                  Your partnership enquiry has been received. Our team will review your information and follow up regarding potential collaboration opportunities.
                </p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2E936F] hover:bg-[#25785A] text-white font-bold text-sm shadow-md transition-all"
                >
                  <span>Return to Home</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      fullName: "",
                      businessEmail: "",
                      companyName: "",
                      jobTitle: "",
                      country: "",
                      partnershipType: "Consulting & Advisory Partner",
                      companyWebsite: "",
                      customerBase: "",
                      partnershipInterest: "",
                      additionalMessage: "",
                      hpField: "",
                    });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 font-bold text-sm transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Submit Another Enquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <div>
              {/* Form Header */}
              <div className="text-center max-w-2xl mx-auto space-y-3 pb-8 sm:pb-10 border-b border-slate-200/80 dark:border-navy-700/70">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF1EB] dark:bg-orange-950/40 border border-[#FDDCD0] dark:border-orange-800/40 text-xs font-mono font-bold text-[#D4521A] dark:text-[#FF7A3D]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F15E1C]" />
                  <span>START THE CONVERSATION</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-navy-900 dark:text-white tracking-tight">
                  Let&apos;s Explore a Partnership
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                  Tell us a little about your organization and how you&apos;d like to collaborate. Our team will review your enquiry and connect with you about potential opportunities.
                </p>
              </div>

              {/* Form Error Banner */}
              {submitError && (
                <div className="my-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-red-800 dark:text-red-200 flex items-start gap-3 text-xs sm:text-sm font-medium">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Main Form Fields */}
              <form onSubmit={handleSubmit} className="space-y-6 pt-6 sm:pt-8 text-left">
                {/* Honeypot field (hidden from screen users) */}
                <input
                  type="text"
                  name="hp_field"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={formData.hpField}
                  onChange={(e) => setFormData({ ...formData, hpField: e.target.value })}
                  className="hidden"
                />

                {/* Row 1: Full Name & Business Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Full Name <span className="text-[#F15E1C]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Alex Morgan"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
                        }}
                        className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? "border-red-500 focus:ring-red-500/20"
                            : "border-slate-300 dark:border-navy-700 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                        }`}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-mono">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Business Email <span className="text-[#F15E1C]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alex@company.com"
                      value={formData.businessEmail}
                      onChange={(e) => {
                        setFormData({ ...formData, businessEmail: e.target.value });
                        if (errors.businessEmail) setErrors((prev) => ({ ...prev, businessEmail: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        errors.businessEmail
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-slate-300 dark:border-navy-700 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    />
                    {errors.businessEmail && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-mono">
                        {errors.businessEmail}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Company Name & Job Title */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Company / Organization Name <span className="text-[#F15E1C]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Advisory Group"
                      value={formData.companyName}
                      onChange={(e) => {
                        setFormData({ ...formData, companyName: e.target.value });
                        if (errors.companyName) setErrors((prev) => ({ ...prev, companyName: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        errors.companyName
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-slate-300 dark:border-navy-700 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    />
                    {errors.companyName && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-mono">
                        {errors.companyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Job Title / Designation <span className="text-[#F15E1C]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Managing Partner / Head of Partnerships"
                      value={formData.jobTitle}
                      onChange={(e) => {
                        setFormData({ ...formData, jobTitle: e.target.value });
                        if (errors.jobTitle) setErrors((prev) => ({ ...prev, jobTitle: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        errors.jobTitle
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-slate-300 dark:border-navy-700 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    />
                    {errors.jobTitle && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-mono">
                        {errors.jobTitle}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Country & Partnership Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Country <span className="text-[#F15E1C]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="United States, United Kingdom, India, Germany..."
                      value={formData.country}
                      onChange={(e) => {
                        setFormData({ ...formData, country: e.target.value });
                        if (errors.country) setErrors((prev) => ({ ...prev, country: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                        errors.country
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-slate-300 dark:border-navy-700 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    />
                    {errors.country && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-mono">
                        {errors.country}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Partnership Type <span className="text-[#F15E1C]">*</span>
                    </label>
                    <select
                      value={formData.partnershipType}
                      onChange={(e) => {
                        setFormData({ ...formData, partnershipType: e.target.value });
                        if (errors.partnershipType) setErrors((prev) => ({ ...prev, partnershipType: "" }));
                      }}
                      className={`w-full rounded-xl border bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 focus:outline-none focus:ring-2 cursor-pointer ${
                        errors.partnershipType
                          ? "border-red-500 focus:ring-red-500/20"
                          : "border-slate-300 dark:border-navy-700 focus:border-[#F15E1C] focus:ring-[#F15E1C]/20"
                      }`}
                    >
                      {PARTNERSHIP_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.partnershipType && (
                      <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-mono">
                        {errors.partnershipType}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 4 (Optional): Company Website & Estimated Customer Base */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Company Website <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://company.com"
                      value={formData.companyWebsite}
                      onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#F15E1C] focus:ring-2 focus:ring-[#F15E1C]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                      Estimated Customer Base <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.customerBase}
                      onChange={(e) => setFormData({ ...formData, customerBase: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 focus:outline-none focus:border-[#F15E1C] focus:ring-2 focus:ring-[#F15E1C]/20 cursor-pointer"
                    >
                      <option value="">Select range...</option>
                      {CUSTOMER_BASE_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range} organizations
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 5: Tell Us About Your Business / Partnership Interest (Optional) */}
                <div className="pt-1">
                  <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    Tell Us About Your Business / Partnership Interest{" "}
                    <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your current service offerings, customer domains, or specific GRC areas you'd like to collaborate on..."
                    value={formData.partnershipInterest}
                    onChange={(e) => setFormData({ ...formData, partnershipInterest: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#F15E1C] focus:ring-2 focus:ring-[#F15E1C]/20 resize-y"
                  />
                </div>

                {/* Row 6: Additional Message (Optional) */}
                <div className="pt-1">
                  <label className="block text-xs font-bold text-navy-900 dark:text-slate-200 mb-1.5">
                    Additional Message <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Any specific questions, timelines, or collaboration details you'd like our team to know..."
                    value={formData.additionalMessage}
                    onChange={(e) => setFormData({ ...formData, additionalMessage: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 dark:border-navy-700 bg-white dark:bg-navy-900 px-4 py-3 text-xs sm:text-sm text-navy-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#F15E1C] focus:ring-2 focus:ring-[#F15E1C]/20 resize-y"
                  />
                </div>

                {/* Submit CTA & Privacy Note */}
                <div className="pt-4 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-[#F15E1C] to-[#D4521A] hover:from-[#e04f0d] hover:to-[#be420f] text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 transition-all duration-200 active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Submitting Partnership Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Partnership Enquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 text-center leading-relaxed">
                    By submitting this form, you agree that OMNiGRC may contact you regarding your partnership enquiry. Please review our{" "}
                    <Link
                      href="/privacy-policy"
                      className="underline text-[#D4521A] dark:text-[#FF7A3D] hover:text-[#F15E1C]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

