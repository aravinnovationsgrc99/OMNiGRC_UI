"use client";

import React from "react";
import { Users, Cpu, Share2, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";

interface PartnerTrack {
  id: string;
  category: string;
  heading: string;
  description: string;
  badge: string;
  badgeColor: string;
  icon: React.ComponentType<{ className?: string }>;
  collaborations: string[];
  ctaLabel: string;
  accentBorder: string;
}

const PARTNER_TRACKS: PartnerTrack[] = [
  {
    id: "consulting",
    category: "Consulting & Advisory Partner",
    heading: "Consulting & Advisory",
    description:
      "Help organizations improve their governance, risk and compliance practices with connected GRC capabilities.",
    badge: "ADVISORY TRACK",
    badgeColor: "text-[#D4521A] bg-[#FFF1EB] dark:bg-orange-950/50 border-[#FDDCD0] dark:border-orange-800/40",
    icon: Users,
    collaborations: [
      "GRC consulting",
      "Risk and compliance advisory",
      "Audit readiness",
      "Governance transformation",
    ],
    ctaLabel: "Collaborate on Advisory",
    accentBorder: "hover:border-[#F15E1C]/60",
  },
  {
    id: "technology",
    category: "Technology & Integration Partner",
    heading: "Technology Partners",
    description:
      "Connect your technology expertise with OMNiGRC to create more integrated and efficient GRC workflows.",
    badge: "INTEGRATION TRACK",
    badgeColor: "text-[#1B664B] bg-[#E6F4EF] dark:bg-emerald-950/50 border-[#2E936F]/30 dark:border-emerald-800/40",
    icon: Cpu,
    collaborations: [
      "Technology integrations",
      "Security solutions",
      "Cloud and infrastructure",
      "Enterprise technology services",
    ],
    ctaLabel: "Integrate Solutions",
    accentBorder: "hover:border-[#2E936F]/60",
  },
  {
    id: "reseller",
    category: "Reseller / Channel Partner",
    heading: "Reseller & Channel Partners",
    description:
      "Expand your service portfolio by introducing OMNiGRC solutions to organizations that need better risk and compliance management.",
    badge: "CHANNEL TRACK",
    badgeColor: "text-[#D4521A] bg-[#FFF1EB] dark:bg-orange-950/50 border-[#FDDCD0] dark:border-orange-800/40",
    icon: Share2,
    collaborations: [
      "Product referrals",
      "Channel distribution",
      "Joint customer engagement",
      "Market expansion",
    ],
    ctaLabel: "Join Channel Network",
    accentBorder: "hover:border-[#F15E1C]/60",
  },
  {
    id: "mssp",
    category: "MSSP & Security Partner",
    heading: "MSSP & Security Partners",
    description:
      "Work together to help organizations improve security oversight, compliance visibility and operational efficiency.",
    badge: "MANAGED GRC TRACK",
    badgeColor: "text-[#1B664B] bg-[#E6F4EF] dark:bg-emerald-950/50 border-[#2E936F]/30 dark:border-emerald-800/40",
    icon: ShieldCheck,
    collaborations: [
      "Managed security services",
      "Compliance operations",
      "Security advisory",
      "Continuous monitoring",
    ],
    ctaLabel: "Deliver Managed GRC",
    accentBorder: "hover:border-[#2E936F]/60",
  },
];

interface PartnerOpportunitiesProps {
  onSelectTrack?: (trackCategory: string) => void;
}

export const PartnerOpportunities: React.FC<PartnerOpportunitiesProps> = ({ onSelectTrack }) => {
  const handleSelect = (category: string) => {
    if (onSelectTrack) {
      onSelectTrack(category);
    }
    const formEl = document.getElementById("partner-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="partner-opportunities"
      className="relative w-full py-12 sm:py-14 lg:py-16 bg-[#FFFDFB] dark:bg-[#080E1B] border-b border-[#E8C090]/70 dark:border-navy-700/70 transition-colors duration-300 scroll-mt-20"
    >
      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D4521A] dark:text-[#FF7A3D] font-semibold">
            PARTNERSHIP MODELS
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white tracking-tight leading-tight">
            Find the Right Way to Partner With Us
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 font-medium leading-relaxed">
            Whether you help organizations manage compliance, deliver technology solutions, or provide expert advisory services, there&apos;s an opportunity to collaborate with OMNiGRC.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {PARTNER_TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.id}
                className={`flex h-full flex-col justify-between rounded-2xl border border-[#E8C090]/80 dark:border-navy-700/80 bg-white dark:bg-[#0D1526] p-5 shadow-sm ${track.accentBorder} group`}
              >
                <div className="space-y-4">
                  {/* Badge & Icon Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider border ${track.badgeColor}`}
                    >
                      {track.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F7D7B0]/60 dark:bg-navy-800 text-[#D4521A] dark:text-slate-100 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Heading & Description */}
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-navy-900 dark:text-white tracking-tight">
                      {track.heading}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  {/* Potential Collaboration List */}
                  <div className="pt-3 border-t border-slate-100 dark:border-navy-700/60 space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider font-extrabold text-slate-500 dark:text-slate-400 block">
                      Potential Collaboration:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                      {track.collaborations.map((collab, cIdx) => (
                        <li key={cIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2E936F] shrink-0 mt-0.5" />
                          <span>{collab}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA Button */}
                <div className="pt-5 mt-4 border-t border-slate-100 dark:border-navy-700/60">
                  <button
                    type="button"
                    onClick={() => handleSelect(track.category)}
                    className="w-full inline-flex h-11 items-center justify-center gap-1.5 px-3 rounded-xl border border-[#E8C090] dark:border-navy-700 bg-[#FFFDFB] dark:bg-navy-900 hover:bg-[#F15E1C] hover:border-[#F15E1C] hover:text-white text-[#0d1b36] dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer group/btn"
                  >
                    <span>{track.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

