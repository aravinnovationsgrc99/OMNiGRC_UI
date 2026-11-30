"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/layout/PageHero";
import { GenericHeroMotif } from "@/components/ui/HeroVisualMotifs";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, Shield, Lock } from "lucide-react";

export default function ContactUsPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [agree, setAgree] = useState(false);
  const [agreeError, setAgreeError] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [messageText, setMessageText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!agree) {
      setAgreeError(true);
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: "N/A",
          message: `Subject: ${subject}\n\n${messageText}`,
          request_type: "CONTACT",
          source_page: "/contact-us"
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send message");
      }

      // Safe non-PII Google conversion event dispatch upon verified API acceptance
      if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
        try {
          (window as any).gtag("event", "generate_lead", {
            event_category: "Lead Generation",
            event_label: "Contact Us Form",
            source_page: "/contact-us",
            value: 1,
          });

          const adsTagId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || "AW-18503231155";
          const adsConversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
          if (adsConversionLabel) {
            (window as any).gtag("event", "conversion", {
              send_to: `${adsTagId}/${adsConversionLabel}`,
              value: 1.0,
              currency: "INR",
              source_page: "/contact-us",
            });
          }
        } catch (trackingErr) {
          console.warn("Analytics event dispatch notice:", trackingErr);
        }
      }

      router.push("/thank-you");
    } catch (err: any) {
      setSubmitError(err.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-navy-900 dark:text-slate-100 flex flex-col justify-between">
      <Header />
      <main className="flex-1">
        <PageHero
          title="Talk to our GRC architects."
          subtitle="Have questions about multi-framework control mapping, asset inventory integration, or risk scoring? Reach out directly."
          visual={<GenericHeroMotif type="contact" />}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-5 sm:p-6 rounded-2xl border border-cardBorderWarm dark:border-slate-800 bg-cardWarm dark:bg-slate-900/60 space-y-4 shadow-sm text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#2E936F]/15 dark:bg-teal/15 text-[#2E936F] dark:text-teal shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[#5a4138] dark:text-slate-400 font-mono text-[11px] uppercase font-bold tracking-wider mb-0.5">EMAIL DIRECT</p>
                    <p className="text-sm font-bold text-navy-900 dark:text-white">contact@omnigrc.co</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#FAB60A]/20 dark:bg-amber/15 text-navy-900 dark:text-amber shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">REGIONAL PRESENCE</p>
                    <p className="text-sm font-bold text-navy-900 dark:text-white">India &amp; United Kingdom</p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl border border-[#2E936F]/30 dark:border-teal/30 bg-[#2E936F]/5 dark:bg-gradient-to-b dark:from-teal/10 dark:to-slate-900/80 text-left">
                <Lock className="h-6 w-6 text-teal mb-2" />
                <h4 className="font-bold text-navy-900 dark:text-white text-sm mb-1">Confidential &amp; Tenant-Isolated</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  All discussions and technical architecture requirements are held in strict confidentiality.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-cardBorderWarm dark:border-slate-800 bg-cardWarm dark:bg-slate-900/80 p-5 sm:p-6 md:p-8 shadow-xl text-left">
                {submitted ? (
                  <div className="p-6 sm:p-8 text-center space-y-4">
                    <CheckCircle2 className="h-12 w-12 text-teal mx-auto" />
                    <h3 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-white">Message Sent!</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Thank you for reaching out to OMNiGRC. A GRC architect will respond within 2 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">Send a Message</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Your Name</label>
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Alex Morgan"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-xs text-navy-900 dark:text-white placeholder:text-slate-400 focus:border-teal focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Work Email</label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="alex@company.com"
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-xs text-navy-900 dark:text-white placeholder:text-slate-400 focus:border-teal focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Subject</label>
                      <input
                        required
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Inquiry about ISO 27001 & SOC 2 Mapping"
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-xs text-navy-900 dark:text-white placeholder:text-slate-400 focus:border-teal focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Tell us about your team's GRC operations..."
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-3 text-xs text-navy-900 dark:text-white placeholder:text-slate-400 focus:border-teal focus:outline-none"
                      />
                    </div>
                    <div className="flex items-start gap-2.5 pt-1">
                      <input
                        type="checkbox"
                        id="contact-agree"
                        checked={agree}
                        onChange={(e) => {
                          setAgree(e.target.checked);
                          if (e.target.checked) setAgreeError(false);
                        }}
                        className="mt-1 h-4 w-4 rounded border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-teal focus:ring-teal"
                      />
                      <label htmlFor="contact-agree" className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        I agree to OMNiGRC&apos;s{" "}
                        <Link
                          href="/terms-of-service"
                          target="_blank"
                          className="text-teal underline font-semibold hover:text-navy-900 dark:hover:text-white transition-colors"
                        >
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy-policy"
                          target="_blank"
                          className="text-teal underline font-semibold hover:text-navy-900 dark:hover:text-white transition-colors"
                        >
                          Privacy Policy
                        </Link>
                        . My information will remain confidential.
                      </label>
                    </div>
                    {agreeError && (
                      <p className="text-2xs text-red-500">You must agree to the Terms of Service & Privacy Policy before sending.</p>
                    )}
                    {submitError && (
                      <p className="text-2xs text-red-500">{submitError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full rounded-xl bg-[#D4521A] dark:bg-teal py-3.5 text-xs font-bold text-white hover:bg-[#B8451A] dark:hover:bg-teal/90 shadow-md flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Sending Message..." : "Send Message"} <Send className="h-4 w-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
