"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { collectClientAttribution } from "@/lib/attribution";
import { markPendingDemoConversion } from "@/lib/google-ads";
import { useI18n } from "@/i18n/context";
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

export const Soc2LeadForm: React.FC = () => {
  const { t, tPhrase, isRtl } = useI18n();
  const router = useRouter();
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
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t("forms.errors.nameRequired");
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = t("forms.errors.nameTooShort");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailTrimmed = formData.workEmail.trim().toLowerCase();
    const emailDomain = emailTrimmed.split("@")[1] || "";

    if (!emailTrimmed) {
      newErrors.workEmail = t("forms.errors.emailRequired");
    } else if (!emailRegex.test(emailTrimmed)) {
      newErrors.workEmail = t("forms.errors.emailInvalid");
    } else if (BLOCKED_PERSONAL_DOMAINS.has(emailDomain)) {
      newErrors.workEmail = t("forms.errors.emailCorporateOnly");
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = t("forms.errors.companyRequired");
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (!formData.phone.trim()) {
      newErrors.phone = t("forms.errors.phoneRequired");
    } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      newErrors.phone = t("forms.errors.phoneInvalid");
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
        const errorInput = document.getElementById(`soc2-${firstErrorKey}`);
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
          source_page: "/lp/soc-2",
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

      markPendingDemoConversion("/lp/soc-2", data.submissionId);
      setSubmittedData({ ...formData });
      setIsSuccess(true);
      router.push("/thank-you");
    } catch (err: any) {
      setSubmitError(
        err?.message ||
          "Unable to submit request. Please try again or email us directly at contact@omnigrc.co."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      workEmail: "",
      phone: "",
      companyName: "",
      hp_field: "",
    });
    setErrors({});
    setSubmitError(null);
    setIsSuccess(false);
    setSubmittedData(null);
  };

  if (isSuccess && submittedData) {
    return (
      <div
        id="lead-form"
        tabIndex={-1}
        className="w-full scroll-mt-24 bg-white border border-[#2e936f]/40 rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden focus:outline-none"
        role="region"
        aria-live="polite"
        aria-label="Demo request confirmation"
      >
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#2e936f]/15 flex items-center justify-center text-[#2e936f]">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">
              Request Received
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 max-w-sm">
              Thank you, <strong className="text-stone-900">{submittedData.fullName}</strong>. Our team will review your SOC 2 scope and follow up to arrange your walkthrough.
            </p>
          </div>

          <div className="w-full p-4 rounded-xl bg-stone-50 border border-stone-200 text-left text-xs space-y-2 text-stone-600">
            <div className="font-bold text-stone-900 flex items-center gap-1.5 font-mono">
              <Clock className="w-4 h-4 text-[#b8451a]" />
              <span>What Happens in Your 20-Min Session:</span>
            </div>
            <ul className="space-y-1 list-disc list-inside text-stone-600">
              <li>Review your target Common Criteria (CC1–CC9) and Trust Services Category scope</li>
              <li>Walk through 30/60/90-day testing cadence setup on the Compliance Board</li>
              <li>Provide an honest, transparent commercial quote for your audit cycle</li>
            </ul>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-stone-600 hover:text-[#b8451a] underline underline-offset-4 cursor-pointer pt-2"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="lead-form"
      className="w-full scroll-mt-20 bg-white border border-[#f7d7b0] rounded-2xl p-4 sm:p-5 lg:p-6 shadow-md relative overflow-hidden"
    >
      <div className="space-y-1 mb-4">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f7d7b0]/40 border border-[#fab60a]/50 text-[11px] font-semibold text-[#b8451a]">
          <Clock className="w-3 h-3" />
          <span>20-Minute Product Walkthrough</span>
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-stone-900 tracking-tight">
          Get Started with SOC 2
        </h2>
        <p className="text-xs text-stone-600 leading-snug">
          Scope Common Criteria (CC1–CC9), 30/60/90-day cadences, and CPA workpapers.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <span className="font-bold">Submission notice: </span>
            <span>{submitError}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {/* Anti-spam honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="soc2-hp_field">Do not fill this field</label>
          <input
            type="text"
            id="soc2-hp_field"
            name="hp_field"
            value={formData.hp_field || ""}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Full Name */}
        <div>
          <label
            htmlFor="soc2-fullName"
            className="block text-xs font-bold text-stone-700 mb-1"
          >
            Full Name <span className="text-[#b8451a]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-500">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              id="soc2-fullName"
              name="fullName"
              required
              autoComplete="name"
              placeholder="e.g. Maya Lin"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "soc2-fullName-error" : undefined}
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-base sm:text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 transition-all ${
                errors.fullName
                  ? "border-red-400 focus:ring-red-400 bg-red-50/20"
                  : "border-stone-300 focus:ring-[#b8451a] focus:border-[#b8451a]"
              }`}
            />
          </div>
          {errors.fullName && (
            <p id="soc2-fullName-error" className="text-[11px] text-red-700 font-medium mt-1">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Corporate Work Email */}
        <div>
          <label
            htmlFor="soc2-workEmail"
            className="block text-xs font-bold text-stone-700 mb-1"
          >
            Corporate Work Email <span className="text-[#b8451a]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-500">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              id="soc2-workEmail"
              name="workEmail"
              required
              autoComplete="email"
              placeholder="maya@company.com"
              value={formData.workEmail}
              onChange={handleChange}
              aria-invalid={!!errors.workEmail}
              aria-describedby={errors.workEmail ? "soc2-workEmail-error" : undefined}
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-base sm:text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 transition-all ${
                errors.workEmail
                  ? "border-red-400 focus:ring-red-400 bg-red-50/20"
                  : "border-stone-300 focus:ring-[#b8451a] focus:border-[#b8451a]"
              }`}
            />
          </div>
          {errors.workEmail && (
            <p id="soc2-workEmail-error" className="text-[11px] text-red-700 font-medium mt-1">
              {errors.workEmail}
            </p>
          )}
        </div>

        {/* Contact Phone */}
        <div>
          <label
            htmlFor="soc2-phone"
            className="block text-xs font-bold text-stone-700 mb-1"
          >
            Contact Phone Number <span className="text-[#b8451a]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-500">
              <Phone className="w-4 h-4" />
            </div>
            <input
              type="tel"
              id="soc2-phone"
              name="phone"
              required
              autoComplete="tel"
              placeholder="+1 555-0199 or +91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "soc2-phone-error" : undefined}
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-base sm:text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 transition-all ${
                errors.phone
                  ? "border-red-400 focus:ring-red-400 bg-red-50/20"
                  : "border-stone-300 focus:ring-[#b8451a] focus:border-[#b8451a]"
              }`}
            />
          </div>
          {errors.phone && (
            <p id="soc2-phone-error" className="text-[11px] text-red-700 font-medium mt-1">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="soc2-companyName"
            className="block text-xs font-bold text-stone-700 mb-1"
          >
            Company Name <span className="text-[#b8451a]">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone-500">
              <Building2 className="w-4 h-4" />
            </div>
            <input
              type="text"
              id="soc2-companyName"
              name="companyName"
              required
              autoComplete="organization"
              placeholder="e.g. Sample Cloud Systems"
              value={formData.companyName}
              onChange={handleChange}
              aria-invalid={!!errors.companyName}
              aria-describedby={errors.companyName ? "soc2-companyName-error" : undefined}
              className={`w-full pl-9 pr-3 py-2 rounded-xl border text-base sm:text-sm text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 transition-all ${
                errors.companyName
                  ? "border-red-400 focus:ring-red-400 bg-red-50/20"
                  : "border-stone-300 focus:ring-[#b8451a] focus:border-[#b8451a]"
              }`}
            />
          </div>
          {errors.companyName && (
            <p id="soc2-companyName-error" className="text-[11px] text-red-700 font-medium mt-1">
              {errors.companyName}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#b8451a] hover:opacity-90 text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-[#b8451a] focus:ring-offset-2 transition-all disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{t("common.submitting")}</span>
            </>
          ) : (
            <>
              <span>{tPhrase("Book a 20-Min Demo")}</span>
              <ArrowRight className={`w-4 h-4 ${isRtl ? "rotate-180" : ""}`} />
            </>
          )}
        </button>

        {/* Trust & Privacy Notice */}
        <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-stone-600 font-mono">
          <Lock className="w-3.5 h-3.5 text-[#006c4d]" />
          <span>Zero spam. No credit card required.</span>
        </div>
      </form>
    </div>
  );
};
