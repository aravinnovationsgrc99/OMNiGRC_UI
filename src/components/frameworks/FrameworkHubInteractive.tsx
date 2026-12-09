"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, GitBranch, UserCheck, CheckCircle2 } from "lucide-react";
import { FRAMEWORKS, type Framework } from "@/lib/frameworks";

const CROSSWALK_LINKS: Record<
  Framework["code"],
  {
    sourceControl: string;
    accentStroke: string;
    accentPillBg: string;
    overlaps: { framework: string; clause: string; dotColor: string }[];
    lpHref?: string;
  }
> = {
  ISO27001: {
    sourceControl: "ISMS Access, Cryptography & Vendor Baselines (Annex A.5 / A.8)",
    accentStroke: "#f15e1c",
    accentPillBg: "bg-[#f7d7b0] border-[#f15e1c]/40 text-stone-900",
    overlaps: [
      { framework: "SOC 2 Type II", clause: "CC6.1 / CC6.6 / CC9.2", dotColor: "#2e936f" },
      { framework: "ISO 42001:2023", clause: "A.5 / A.8 Safeguards", dotColor: "#fab60a" },
      { framework: "India DPDP Act", clause: "Section 8(5) Safeguards", dotColor: "#f15e1c" },
      { framework: "GDPR", clause: "Article 32 Technical Rules", dotColor: "#2e936f" },
    ],
    lpHref: "/lp/iso-27001",
  },
  ISO42001: {
    sourceControl: "AI System Registry, Impact Assessment & Human Ratification",
    accentStroke: "#fab60a",
    accentPillBg: "bg-[#ffec69] border-[#fab60a] text-stone-900",
    overlaps: [
      { framework: "ISO 27001:2022", clause: "A.5.9 / Clause 6 Risk", dotColor: "#f15e1c" },
      { framework: "GDPR / UK GDPR", clause: "Article 35 DPIA Triggers", dotColor: "#2e936f" },
      { framework: "SOC 2", clause: "CC7.2 / PI1.3 Integrity", dotColor: "#2e936f" },
      { framework: "India DPDP Act", clause: "Sections 5–6 Purpose", dotColor: "#f15e1c" },
    ],
    lpHref: "/lp/iso-42001",
  },
  SOC2: {
    sourceControl: "AICPA CC1–CC9 Logical Access, Patching & Change Approvals",
    accentStroke: "#2e936f",
    accentPillBg: "bg-[#2e936f]/15 border-[#2e936f]/45 text-[#006c4d]",
    overlaps: [
      { framework: "ISO 27001:2022", clause: "A.8.5 / A.8.8 / A.8.32", dotColor: "#f15e1c" },
      { framework: "HIPAA Security Rule", clause: "§164.312(a) & (c)", dotColor: "#2e936f" },
      { framework: "India DPDP Act", clause: "Section 8(5) & 8(2)", dotColor: "#f15e1c" },
      { framework: "GDPR", clause: "Article 32 Security", dotColor: "#2e936f" },
    ],
    lpHref: "/lp/soc-2",
  },
  GDPR: {
    sourceControl: "Article 30 RoPA Inventory, Art. 32 Safeguards & Art. 35 DPIAs",
    accentStroke: "#2e936f",
    accentPillBg: "bg-[#f7d7b0]/70 border-[#2e936f]/45 text-stone-900",
    overlaps: [
      { framework: "India DPDP Act", clause: "Sec 5 / 8(5) / 11–13", dotColor: "#f15e1c" },
      { framework: "ISO 27001:2022", clause: "A.5.34 Privacy & PII", dotColor: "#f15e1c" },
      { framework: "SOC 2 Privacy", clause: "P1.0–P8.0 Notice/Access", dotColor: "#2e936f" },
      { framework: "ISO 42001:2023", clause: "A.7 Data Lineage", dotColor: "#fab60a" },
    ],
    lpHref: "/lp/gdpr",
  },
  DPDP: {
    sourceControl: "Data Fiduciary Notices (Sec 5), Safeguards (Sec 8(5)) & Rights",
    accentStroke: "#f15e1c",
    accentPillBg: "bg-[#f7d7b0] border-[#f15e1c]/50 text-stone-900",
    overlaps: [
      { framework: "GDPR / UK GDPR", clause: "Art. 7 / 32 / 33 Parity", dotColor: "#2e936f" },
      { framework: "ISO 27001:2022", clause: "A.8.24 / A.5.19 Vendors", dotColor: "#f15e1c" },
      { framework: "SOC 2 Type II", clause: "CC6.1 / CC9.2 / Privacy", dotColor: "#2e936f" },
      { framework: "HIPAA", clause: "§164.312 Encryption", dotColor: "#fab60a" },
    ],
    lpHref: "/lp/dpdp-compliance",
  },
  HIPAA: {
    sourceControl: "§164.308 Admin, §164.310 Physical, §164.312 Tech & §164.314 BAA",
    accentStroke: "#2e936f",
    accentPillBg: "bg-[#ffec69]/75 border-[#2e936f]/45 text-stone-900",
    overlaps: [
      { framework: "SOC 2 Type II", clause: "CC6.1 / CC7.1 / CC9.2", dotColor: "#2e936f" },
      { framework: "ISO 27001:2022", clause: "A.5 / A.7 / A.8 Rules", dotColor: "#f15e1c" },
      { framework: "GDPR", clause: "Art. 32 Sensitive Data", dotColor: "#2e936f" },
      { framework: "India DPDP Act", clause: "Sec 8(5) Safeguards", dotColor: "#f15e1c" },
    ],
    lpHref: "/lp/hipaa",
  },
};

export const FrameworkHubInteractive: React.FC = () => {
  const [activeCode, setActiveCode] = useState<Framework["code"]>("ISO27001");
  const fw = FRAMEWORKS.find((f) => f.code === activeCode) ?? FRAMEWORKS[0];
  const cw = CROSSWALK_LINKS[activeCode];

  return (
    <section
      aria-labelledby="hub-crosswalk-heading"
      className="w-full py-10 sm:py-14 bg-[#f7d7b0]/20 dark:bg-stone-900/50 border-b border-[#f7d7b0] dark:border-stone-800"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#b8451a] dark:text-[#f7d7b0]">
              <GitBranch className="w-3.5 h-3.5 text-[#f15e1c]" aria-hidden="true" />
              Interactive Map-Once Framework Crosswalk (Illustrative Mapping Example)
            </span>
            <h2
              id="hub-crosswalk-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white tracking-tight"
            >
              Trace Shared Safeguards Across Global Standards
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Framework selector"
            className="flex flex-wrap gap-2"
          >
            {FRAMEWORKS.map((item) => {
              const selected = item.code === activeCode;
              return (
                <button
                  key={item.code}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCode(item.code)}
                  className={`font-mono text-xs font-bold px-3.5 py-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f15e1c] ${
                    selected
                      ? "bg-[#b8451a] text-white shadow-xs"
                      : "bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200 border border-[#f7d7b0] dark:border-stone-700 hover:border-[#f15e1c]"
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 border-y border-[#f7d7b0] dark:border-stone-800">
          {/* Source Framework Node */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-[10px] font-bold uppercase tracking-wider ${cw.accentPillBg} dark:bg-stone-900 dark:text-[#f7d7b0]`}
              >
                {fw.region}
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#006c4d] dark:text-[#ffec69]">
                {fw.badge}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
              {fw.name}
            </h3>

            <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {cw.sourceControl}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/frameworks/${fw.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#006c4d] hover:opacity-90 text-white text-xs font-bold transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2e936f]"
              >
                <span>Open {fw.name} Guide</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              {cw.lpHref && (
                <Link
                  href={cw.lpHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-stone-900 border border-[#f7d7b0] dark:border-stone-700 text-stone-900 dark:text-white text-xs font-bold hover:border-[#f15e1c] transition-colors"
                >
                  <span>Dedicated Walkthrough</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Brand Palette SVG Splines */}
          <div className="hidden lg:flex lg:col-span-2 justify-center">
            <svg viewBox="0 0 130 176" className="w-32 h-40 overflow-visible" aria-hidden="true">
              <line x1="0" y1="88" x2="38" y2="88" stroke={cw.accentStroke} strokeWidth="2.5" />
              <path d="M38 88 C68 88 76 22 130 22" fill="none" stroke={cw.overlaps[0].dotColor} strokeWidth="2" />
              <path d="M38 88 C68 88 76 66 130 66" fill="none" stroke={cw.overlaps[1].dotColor} strokeWidth="2" />
              <path d="M38 88 C68 88 76 110 130 110" fill="none" stroke={cw.overlaps[2].dotColor} strokeWidth="2" />
              <path d="M38 88 C68 88 76 154 130 154" fill="none" stroke={cw.overlaps[3].dotColor} strokeWidth="2" />
              <circle cx="38" cy="88" r="10" fill="#ffffff" stroke={cw.accentStroke} strokeWidth="2.5" />
              <circle cx="38" cy="88" r="3.5" fill={cw.accentStroke} />
            </svg>
          </div>

          {/* Mapped Targets */}
          <div className="lg:col-span-5 divide-y divide-[#f7d7b0] dark:divide-stone-800">
            {cw.overlaps.map((o) => (
              <div key={o.framework} className="py-3 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-stone-900 dark:text-white">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: o.dotColor }}
                    aria-hidden="true"
                  />
                  {o.framework}
                </span>
                <span className="font-mono text-xs font-bold text-[#b8451a] dark:text-[#f7d7b0]">
                  {o.clause}
                </span>
              </div>
            ))}
            <div className="pt-3 flex items-center gap-2 font-mono text-[11px] text-stone-700 dark:text-stone-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#006c4d] shrink-0" aria-hidden="true" />
              <UserCheck className="w-3.5 h-3.5 text-[#b8451a] shrink-0" aria-hidden="true" />
              <span>Advisory AI proposes candidate crosswalks; human reviewers ratify every link.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
