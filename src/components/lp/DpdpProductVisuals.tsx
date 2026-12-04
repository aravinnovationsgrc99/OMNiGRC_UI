import React from "react";
import { FileText, Users2, ShieldAlert } from "lucide-react";
import {
  ProductScreenshotSlots,
  type ScreenshotSlotItem,
} from "@/components/lp/ProductScreenshotSlots";

const DPDP_SCREENSHOT_SLOTS: ScreenshotSlotItem[] = [
  {
    slotNumber: "Screen 01",
    badge: "Notice Records",
    title: "Consent & Notice Management",
    moduleTag: "Section 5 & 6",
    caption:
      "Organize versioned privacy notices, purpose records, and internal review approvals in one catalog.",
    highlights: ["Notice version history", "Assigned review owners"],
    icon: FileText,
  },
  {
    slotNumber: "Screen 02",
    badge: "Third-Party DPA",
    title: "Vendor & Processor Register",
    moduleTag: "Section 8(1)–8(2)",
    caption:
      "Track cloud infrastructure, sub-processors, executed DPAs, and periodic vendor security reviews.",
    highlights: ["Data processor catalog", "Periodic DPA review dates"],
    icon: Users2,
  },
  {
    slotNumber: "Screen 03",
    badge: "Incident & Log",
    title: "Breach Management & Governance Timeline",
    moduleTag: "Section 8(5)–8(6)",
    caption:
      "Coordinate incident escalation workflows, corrective actions, and dated policy/risk review logs.",
    highlights: ["Escalation task workflows", "Timestamped review log"],
    icon: ShieldAlert,
  },
];

/**
 * 3-card product screenshot showcase for /lp/dpdp-compliance.
 * Displays clearly labelled 16:10 preview slots prepared for verified product screenshots.
 */
export const DpdpProductVisuals: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="max-w-3xl mx-auto text-center">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#b83d00] dark:text-amber block mb-1.5">
          Product Preview Slots
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-navy-900 dark:text-white tracking-tight">
          Core Views Prepared for Live Demo Walkthroughs
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
          Verified product captures will replace these preview frames cleanly. Inspect the sample workflow below or book a walkthrough for a live screen share.
        </p>
      </div>

      <ProductScreenshotSlots variant="dpdp" items={DPDP_SCREENSHOT_SLOTS} />
    </div>
  );
};
