"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Lock,
  Building2,
  ClipboardCheck,
  AlertCircle,
  CheckCircle2,
  FileSignature,
} from "lucide-react";

type SafeguardLayerId = "administrative" | "physical" | "technical";

interface SafeguardLayer {
  id: SafeguardLayerId;
  cfr: string;
  title: string;
  tagline: string;
  controls: { section: string; label: string; cadence: string; detail: string }[];
}

const SAFEGUARD_LAYERS: SafeguardLayer[] = [
  {
    id: "administrative",
    cfr: "45 CFR §164.308",
    title: "Administrative Safeguards",
    tagline: "Foundation of HIPAA audit readiness—risk analysis, workforce training, and contingency governance.",
    controls: [
      {
        section: "§164.308(a)(1)",
        label: "Periodic Risk Analysis & Risk Management",
        cadence: "Quarterly / Annual",
        detail: "Identify threats and vulnerabilities to ePHI assets using standardized 5×5 likelihood and impact treatment workflows.",
      },
      {
        section: "§164.308(a)(5)",
        label: "Workforce Security Awareness Training",
        cadence: "Annual Sign-Off",
        detail: "Track completion attestations, phishing readiness, and named compliance owner approvals per department.",
      },
      {
        section: "§164.308(a)(7)",
        label: "Contingency Plan & Disaster Recovery Testing",
        cadence: "Semi-Annual Restore",
        detail: "Maintain recovery time tests, backup verification records, and emergency-mode operational playbooks.",
      },
    ],
  },
  {
    id: "physical",
    cfr: "45 CFR §164.310",
    title: "Physical Safeguards",
    tagline: "Control physical facility access, endpoint workstations, and media disposal chains.",
    controls: [
      {
        section: "§164.310(a)",
        label: "Facility Access Controls & Visitor Logs",
        cadence: "90-Day Access Review",
        detail: "Index badge logs, cloud colocation SOC 2 attestations, and maintenance access approvals.",
      },
      {
        section: "§164.310(b)–(c)",
        label: "Workstation Security & Lock Standards",
        cadence: "Continuous MDM Policy",
        detail: "Record endpoint encryption compliance, automatic screen-lock rules, and remote workforce policy sign-offs.",
      },
      {
        section: "§164.310(d)",
        label: "Device & Media Disposal Attestations",
        cadence: "Per-Decommission",
        detail: "Store sanitization certificates and chain-of-custody records before hardware or volume retirement.",
      },
    ],
  },
  {
    id: "technical",
    cfr: "45 CFR §164.312",
    title: "Technical Safeguards",
    tagline: "Verify unique identities, audit log reviews, integrity safeguards, and transmission security.",
    controls: [
      {
        section: "§164.312(a)",
        label: "Unique User Identification & Access Control",
        cadence: "Monthly RBAC Review",
        detail: "Enforce SSO/MFA pointers, least-privilege role approvals, and emergency access procedures.",
      },
      {
        section: "§164.312(b)",
        label: "Audit Controls & Activity Review Cadence",
        cadence: "Monthly Log Review",
        detail: "Schedule recurring compliance reviews linking external SIEM and EHR audit trails to named reviewers.",
      },
      {
        section: "§164.312(c)–(e)",
        label: "ePHI Integrity & TLS/KMS Encryption",
        cadence: "Quarterly Verification",
        detail: "Cross-map encryption key hygiene and integrity monitoring evidence alongside SOC 2 and ISO 27001 controls.",
      },
    ],
  },
];

const BAA_ENTITY_ROWS = [
  {
    obligation: "Primary Patient Notice & Minimum Necessary Rule",
    coveredEntity: "Owns Notice of Privacy Practices (NPP) & Treatment disclosures",
    businessAssociate: "Conforms strictly to permitted contractual BAA scope",
  },
  {
    obligation: "§164.308(a)(1) Periodic Security Risk Analysis",
    coveredEntity: "Mandatory for hospital, payer, & clinic ePHI systems",
    businessAssociate: "Mandatory for SaaS, cloud host, & analytics workloads",
  },
  {
    obligation: "§164.314 BAA Flow-Down & Subcontractor Register",
    coveredEntity: "Executes BAAs with every vendor handling ePHI",
    businessAssociate: "Flows identical safeguards to downstream sub-BAAs",
  },
  {
    obligation: "§164.400–414 Breach Notification Triage",
    coveredEntity: "Notifies affected individuals, HHS OCR, and media (if >= 500)",
    businessAssociate: "Notifies Covered Entity without unreasonable delay",
  },
];

/**
 * Interactive 3-Layer Clinical ePHI Defense Explorer (§164.308 / §164.310 / §164.312).
 */
export const HipaaSafeguardLayerSection: React.FC = () => {
  const [activeLayerId, setActiveLayerId] = useState<SafeguardLayerId>("administrative");
  const activeLayer =
    SAFEGUARD_LAYERS.find((l) => l.id === activeLayerId) || SAFEGUARD_LAYERS[0];

  return (
    <section
      aria-labelledby="hipaa-layers-heading"
      className="w-full py-12 bg-[#2e936f]/6 border-y border-[#2e936f]/25"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              45 CFR §164.308–§164.312 Defense Architecture
            </span>
            <h2
              id="hipaa-layers-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Three-Layer ePHI Safeguards Mapped to Recurring Reviews
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="HIPAA Security Rule Safeguard Layer"
            className="inline-flex flex-wrap p-1 rounded-xl bg-white border border-[#2e936f]/35 shadow-xs self-start gap-1"
          >
            {SAFEGUARD_LAYERS.map((layer) => {
              const selected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#006c4d] text-white"
                      : "text-stone-700 hover:bg-[#ffec69]/35"
                  }`}
                >
                  {layer.title.replace(" Safeguards", "")} ({layer.cfr.replace("45 CFR ", "")})
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-label={activeLayer.title}
          className="rounded-2xl bg-white border border-[#2e936f]/35 p-6 sm:p-7 space-y-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-stone-200">
            <div className="space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
                {activeLayer.cfr}
              </span>
              <h3 className="text-xl font-extrabold text-stone-900">{activeLayer.title}</h3>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl">{activeLayer.tagline}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeLayer.controls.map((ctrl) => (
              <div
                key={ctrl.section}
                className="rounded-xl border border-stone-200 bg-white p-5 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#006c4d]">
                      {ctrl.section}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#ffec69]/65 border border-[#fab60a] font-mono text-[10px] font-bold text-stone-900">
                      {ctrl.cadence}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-stone-900">{ctrl.label}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{ctrl.detail}</p>
                </div>
                <div className="pt-2 border-t border-stone-100 flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#006c4d]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Audit Evidence Pointer Linked
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * §164.314 BAA Register & Covered Entity vs. Business Associate Split + HHS Disclaimer.
 */
export const HipaaBaaAndBoundariesSection: React.FC = () => {
  return (
    <section
      aria-labelledby="hipaa-baa-heading"
      className="w-full py-12 bg-white"
    >
      <div className="max-w-none xl:px-12 mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#006c4d] block">
              §164.314 BAA Governance &amp; Shared Scope
            </span>
            <h2
              id="hipaa-baa-heading"
              className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight"
            >
              Covered Entities vs. Business Associates: Clear Responsibility Lines
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ffec69]/45 border border-[#fab60a] text-xs font-bold text-stone-900 self-start">
            <FileSignature className="w-4 h-4 text-[#b8451a]" aria-hidden="true" />
            BAA Reference &amp; Review Cadence Ledger
          </div>
        </div>

        {/* Clean Responsive Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#2e936f]/8 border-b border-stone-200 text-xs font-extrabold text-stone-900">
                <th className="py-3.5 px-5">HIPAA Requirement</th>
                <th className="py-3.5 px-5">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#006c4d]" aria-hidden="true" />
                    Covered Entity
                  </span>
                </th>
                <th className="py-3.5 px-5">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#b8451a]" aria-hidden="true" />
                    Business Associate (Healthtech / SaaS)
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-xs text-stone-700">
              {BAA_ENTITY_ROWS.map((row) => (
                <tr key={row.obligation} className="hover:bg-stone-50/70">
                  <td className="py-3.5 px-5 font-bold text-stone-900">{row.obligation}</td>
                  <td className="py-3.5 px-5">{row.coveredEntity}</td>
                  <td className="py-3.5 px-5">{row.businessAssociate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Explicit Regulatory & Technical Scope Guardrails */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#fab60a]/70 bg-[#ffec69]/22 p-4 flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-[#b8451a] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5 text-xs text-stone-800">
              <span className="font-bold block">No Official HHS HIPAA Certification Exists</span>
              <p className="leading-relaxed">
                HHS/OCR does not accredit or issue official HIPAA certifications. OMNiGRC demonstrates audit readiness against 45 CFR Parts 160 &amp; 164 alongside cross-mapped SOC 2 &amp; ISO 27001 controls.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#2e936f]/35 bg-[#2e936f]/6 p-4 flex items-start gap-3">
            <Lock className="w-4 h-4 text-[#006c4d] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-0.5 text-xs text-stone-800">
              <span className="font-bold block">Metadata &amp; Evidence Pointers—Zero Patient PHI Stored</span>
              <p className="leading-relaxed">
                <ClipboardCheck className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-[#006c4d]" aria-hidden="true" />
                OMNiGRC indexes periodic Risk Analyses, BAA references, and review timestamps without ingesting live EHR clinical records or auto-executing BAAs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
