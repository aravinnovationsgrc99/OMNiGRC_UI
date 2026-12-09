"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { collectClientAttribution } from "@/lib/attribution";
import { markPendingDemoConversion } from "@/lib/google-ads";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  Loader2,
  User,
  Mail,
  Building2,
  Phone,
  Lock,
} from "lucide-react";

export type LeadFormAccentTone = "yellow" | "green" | "peach";

export interface FrameworkLeadFormProps {
  sourcePage: string;
  fieldIdPrefix: string;
  accentTone: LeadFormAccentTone;
  eyebrow: string;
  badgeText: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  emailPlaceholder?: string;
  companyPlaceholder?: string;
  trustNote: string;
}

interface FormState {
  fullName: string;
  workEmail: string;
  phone: string;
  companyName: string;
  hp_field?: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  phone?: string;
  companyName?: string;
}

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

const TONE_STYLES: Record<
  LeadFormAccentTone,
  {
    topStripe: string;
    cardBorder: string;
    badge: string;
    eyebrowText: string;
    focusBorder: string;
    button: string;
    trustCheck: string;
  }
> = {
  yellow: {
    topStripe: "bg-[#fab60a]",
    cardBorder: "border-[#fab60a]/60",
    badge: "bg-[#ffec69] border-[#fab60a] text-stone-900",
    eyebrowText: "text-[#b8451a]",
    focusBorder: "focus:border-[#f15e1c] focus:ring-[#f15e1c]/20",
    button:
      "bg-[#b8451a] hover:bg-[#9c3914] text-white shadow-sm",
    trustCheck: "text-[#006c4d]",
  },
  green: {
    topStripe: "bg-[#2e936f]",
    cardBorder: "border-[#2e936f]/45",
    badge: "bg-[#2e936f]/12 border-[#2e936f]/40 text-[#006c4d]",
    eyebrowText: "text-[#006c4d]",
    focusBorder: "focus:border-[#2e936f] focus:ring-[#2e936f]/20",
    button:
      "bg-[#006c4d] hover:bg-[#00553c] text-white shadow-sm",
    trustCheck: "text-[#006c4d]",
  },
  peach: {
    topStripe: "bg-[#f15e1c]",
    cardBorder: "border-[#f7d7b0]",
    badge: "bg-[#f7d7b0]/45 border-[#f7d7b0] text-stone-900",
    eyebrowText: "text-[#b8451a]",
    focusBorder: "focus:border-[#f15e1c] focus:ring-[#f15e1c]/20",
    button:
      "bg-[#b8451a] hover:bg-[#9c3914] text-white shadow-sm",
    trustCheck: "text-[#006c4d]",
  },
};

/**
 * Shared accessible corporate demo lead capture form for dedicated framework LPs.
 * Preserves server contract (/api/demo-requests), honeypot, corporate email gating,
 * UTM/GCLID client attribution, and deferred /thank-you conversion verification.
 */
export const FrameworkLeadForm: React.FC<FrameworkLeadFormProps> = ({
  sourcePage,
  fieldIdPrefix,
  accentTone,
  eyebrow,
  badgeText,
  title,
  subtitle,
  ctaLabel,
  emailPlaceholder = "ananya@yourcompany.com",
  companyPlaceholder = "Acme Enterprises",
  trustNote,
}) => {
  const router = useRouter();
  const tone = TONE_STYLES[accentTone];

  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    workEmail: "",
    phone: "",
    companyName: "",
    hp_field: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailTrimmed = formData.workEmail.trim().toLowerCase();
    const emailDomain = emailTrimmed.split("@")[1] || "";

    if (!emailTrimmed) {
      newErrors.workEmail = "Please enter your corporate work email.";
    } else if (!emailRegex.test(emailTrimmed)) {
      newErrors.workEmail = "Please enter a valid email address.";
    } else if (BLOCKED_PERSONAL_DOMAINS.has(emailDomain)) {
      newErrors.workEmail =
        "Please provide a corporate work email (Gmail, Yahoo, and Outlook are not accepted).";
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Please enter your company or organisation name.";
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your contact phone number.";
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone = "Please enter a valid phone number (7–15 digits).";
    }

    setErrors(newErrors);
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      const firstErrorKey = Object.keys(validationErrors)[0];
      if (firstErrorKey) {
        const errorInput = document.getElementById(`${fieldIdPrefix}-${firstErrorKey}`);
        if (errorInput) errorInput.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const attribution = collectClientAttribution();
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.workEmail.trim().toLowerCase(),
          company: formData.companyName.trim(),
          phone: formData.phone.trim(),
          request_type: "DEMO",
          source_page: sourcePage,
          hp_field: formData.hp_field,
          utm_source: attribution.utm_source || undefined,
          utm_medium: attribution.utm_medium || undefined,
          utm_campaign: attribution.utm_campaign || undefined,
          utm_term: attribution.utm_term || undefined,
          utm_content: attribution.utm_content || undefined,
          gclid: attribution.gclid || undefined,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(
          data.error ||
            "Unable to submit request. Please try again or email us directly at contact@omnigrc.co."
        );
      }

      markPendingDemoConversion(sourcePage, data.submissionId);
      setIsSuccess(true);
      router.push("/thank-you");
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to submit request. Please try again or email us directly at contact@omnigrc.co.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div
        id="lead-form"
        className={`rounded-2xl bg-white border ${tone.cardBorder} shadow-lg p-6 sm:p-7 text-center space-y-4`}
      >
        <div className="w-12 h-12 rounded-full bg-[#2e936f]/12 text-[#006c4d] flex items-center justify-center mx-auto border border-[#2e936f]/30">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h3 className="text-lg font-extrabold text-stone-900">Walkthrough Request Received</h3>
          <p className="text-sm text-stone-600">
            Redirecting you to your confirmation page&hellip;
          </p>
        </div>
        <Link
          href="/thank-you"
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${tone.button}`}
        >
          Continue to Confirmation
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div
      id="lead-form"
      className={`relative rounded-2xl bg-white border ${tone.cardBorder} shadow-lg overflow-hidden`}
    >
      <div className={`h-1.5 w-full ${tone.topStripe}`} aria-hidden="true" />

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2 pb-4 border-b border-stone-200">
          <div className="space-y-0.5">
            <span
              className={`font-mono text-[11px] font-bold uppercase tracking-wider block ${tone.eyebrowText}`}
            >
              {eyebrow}
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-stone-900 tracking-tight leading-snug">
              {title}
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">{subtitle}</p>
          </div>
          <span
            className={`shrink-0 inline-flex items-center px-2.5 py-1 rounded-full border font-mono text-[10px] font-bold ${tone.badge}`}
          >
            {badgeText}
          </span>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3">
          {/* Anti-spam honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`${fieldIdPrefix}-hp`}>Website</label>
            <input
              id={`${fieldIdPrefix}-hp`}
              type="text"
              name="hp_field"
              value={formData.hp_field}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {submitError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f15e1c]/10 border border-[#f15e1c]/40 text-xs text-stone-900"
            >
              <AlertCircle className="w-4 h-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label
              htmlFor={`${fieldIdPrefix}-fullName`}
              className="block text-xs font-bold text-stone-800 mb-1"
            >
              Full Name <span className="text-[#b8451a]">*</span>
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={`${fieldIdPrefix}-fullName`}
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Ananya Sharma"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? `${fieldIdPrefix}-fullName-err` : undefined}
                className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm text-stone-900 placeholder:text-stone-400 bg-white outline-none focus:ring-2 transition-colors ${
                  errors.fullName
                    ? "border-[#b8451a] focus:border-[#b8451a] focus:ring-[#f15e1c]/20"
                    : `border-stone-300 ${tone.focusBorder}`
                }`}
              />
            </div>
            {errors.fullName && (
              <p id={`${fieldIdPrefix}-fullName-err`} className="mt-1 text-xs font-medium text-[#b8451a]">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Corporate Work Email */}
          <div>
            <label
              htmlFor={`${fieldIdPrefix}-workEmail`}
              className="block text-xs font-bold text-stone-800 mb-1"
            >
              Work Email <span className="text-[#b8451a]">*</span>
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={`${fieldIdPrefix}-workEmail`}
                name="workEmail"
                type="email"
                autoComplete="email"
                required
                value={formData.workEmail}
                onChange={handleChange}
                placeholder={emailPlaceholder}
                aria-invalid={Boolean(errors.workEmail)}
                aria-describedby={errors.workEmail ? `${fieldIdPrefix}-workEmail-err` : undefined}
                className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm text-stone-900 placeholder:text-stone-400 bg-white outline-none focus:ring-2 transition-colors ${
                  errors.workEmail
                    ? "border-[#b8451a] focus:border-[#b8451a] focus:ring-[#f15e1c]/20"
                    : `border-stone-300 ${tone.focusBorder}`
                }`}
              />
            </div>
            {errors.workEmail && (
              <p id={`${fieldIdPrefix}-workEmail-err`} className="mt-1 text-xs font-medium text-[#b8451a]">
                {errors.workEmail}
              </p>
            )}
          </div>

          {/* Company & Phone 2-col row on sm+ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor={`${fieldIdPrefix}-companyName`}
                className="block text-xs font-bold text-stone-800 mb-1"
              >
                Company <span className="text-[#b8451a]">*</span>
              </label>
              <div className="relative">
                <Building2
                  className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id={`${fieldIdPrefix}-companyName`}
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder={companyPlaceholder}
                  aria-invalid={Boolean(errors.companyName)}
                  aria-describedby={errors.companyName ? `${fieldIdPrefix}-companyName-err` : undefined}
                  className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm text-stone-900 placeholder:text-stone-400 bg-white outline-none focus:ring-2 transition-colors ${
                    errors.companyName
                      ? "border-[#b8451a] focus:border-[#b8451a] focus:ring-[#f15e1c]/20"
                      : `border-stone-300 ${tone.focusBorder}`
                  }`}
                />
              </div>
              {errors.companyName && (
                <p id={`${fieldIdPrefix}-companyName-err`} className="mt-1 text-xs font-medium text-[#b8451a]">
                  {errors.companyName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${fieldIdPrefix}-phone`}
                className="block text-xs font-bold text-stone-800 mb-1"
              >
                Phone <span className="text-[#b8451a]">*</span>
              </label>
              <div className="relative">
                <Phone
                  className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id={`${fieldIdPrefix}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${fieldIdPrefix}-phone-err` : undefined}
                  className={`w-full pl-9 pr-3 py-2 rounded-xl border text-sm text-stone-900 placeholder:text-stone-400 bg-white outline-none focus:ring-2 transition-colors ${
                    errors.phone
                      ? "border-[#b8451a] focus:border-[#b8451a] focus:ring-[#f15e1c]/20"
                      : `border-stone-300 ${tone.focusBorder}`
                  }`}
                />
              </div>
              {errors.phone && (
                <p id={`${fieldIdPrefix}-phone-err`} className="mt-1 text-xs font-medium text-[#b8451a]">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full mt-1 py-3 px-4 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 ${tone.button}`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Submitting Request&hellip;
              </>
            ) : (
              <>
                {ctaLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>

          <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className={`w-3.5 h-3.5 ${tone.trustCheck}`} aria-hidden="true" />
              {trustNote}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
              20-min live session
            </span>
          </div>

          <p className="text-[11px] text-stone-500 leading-relaxed flex items-start gap-1.5">
            <Lock className="w-3 h-3 text-stone-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Protected by corporate email validation. By requesting a demo you agree to our{" "}
              <Link href="/privacy-policy" className="underline hover:text-stone-800">
                Privacy Policy
              </Link>
              .
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};
