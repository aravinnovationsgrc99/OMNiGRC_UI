import React from "react";
import { ImageIcon, ArrowUpRight, MonitorPlay } from "lucide-react";

export interface ScreenshotSlotItem {
  slotNumber: string;
  badge: string;
  title: string;
  moduleTag: string;
  caption: string;
  highlights: string[];
  icon: React.ElementType;
}

interface ProductScreenshotSlotsProps {
  variant: "soc2" | "dpdp";
  items: ScreenshotSlotItem[];
}

/**
 * Renders a uniform 3-card 16:10 product screenshot showcase prepared for verified product assets.
 * Displays clearly labelled preview slots without synthetic mock dashboards or stock images.
 */
export const ProductScreenshotSlots: React.FC<ProductScreenshotSlotsProps> = ({
  variant,
  items,
}) => {
  const isSoc2 = variant === "soc2";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className={
              isSoc2
                ? "flex flex-col rounded-2xl border border-[#f7d7b0] bg-white shadow-xs hover:border-[#ce4700]/45 transition-colors overflow-hidden"
                : "flex flex-col rounded-2xl border border-slate-200 dark:border-navy-700/80 bg-white dark:bg-[#16233F]/90 shadow-xs hover:border-[#006c4d]/45 transition-colors overflow-hidden"
            }
          >
            {/* Card Top Bar */}
            <div
              className={
                isSoc2
                  ? "px-4 py-3 border-b border-[#f7d7b0]/70 bg-[#f7d7b0]/15 flex items-center justify-between gap-2"
                  : "px-4 py-3 border-b border-slate-200/80 dark:border-navy-700/80 bg-slate-50/70 dark:bg-navy-900/60 flex items-center justify-between gap-2"
              }
            >
              <span
                className={
                  isSoc2
                    ? "text-[11px] font-mono font-bold uppercase tracking-wider text-[#b83d00]"
                    : "text-[11px] font-mono font-bold uppercase tracking-wider text-[#006c4d] dark:text-teal-300"
                }
              >
                {item.slotNumber} • {item.badge}
              </span>
              <span
                className={
                  isSoc2
                    ? "text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white border border-[#f7d7b0] text-stone-700"
                    : "text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300"
                }
              >
                {item.moduleTag}
              </span>
            </div>

            {/* 16:10 Verified Screenshot Slot Container */}
            <div
              className={
                isSoc2
                  ? "relative aspect-[16/10] w-full bg-stone-50 border-b border-[#f7d7b0]/60 p-4 flex flex-col justify-between"
                  : "relative aspect-[16/10] w-full bg-slate-50 dark:bg-navy-950/70 border-b border-slate-200/70 dark:border-navy-700/70 p-4 flex flex-col justify-between"
              }
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-stone-300 dark:bg-navy-600" />
                  <span className="w-2 h-2 rounded-full bg-stone-300 dark:bg-navy-600" />
                  <span className="w-2 h-2 rounded-full bg-stone-300 dark:bg-navy-600" />
                </div>
                <span
                  className={
                    isSoc2
                      ? "inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#f7d7b0]/40 text-[#b83d00]"
                      : "inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-[#006c4d] dark:text-teal-300"
                  }
                >
                  <ImageIcon className="w-3 h-3" aria-hidden="true" />
                  <span>Preview Slot — Shown in Demo</span>
                </span>
              </div>

              <div
                className={
                  isSoc2
                    ? "my-auto rounded-xl border border-dashed border-[#ce4700]/35 bg-white/90 p-3.5 text-center space-y-1.5"
                    : "my-auto rounded-xl border border-dashed border-[#006c4d]/35 bg-white/90 dark:bg-navy-900/80 p-3.5 text-center space-y-1.5"
                }
              >
                <div
                  className={
                    isSoc2
                      ? "w-8 h-8 mx-auto rounded-lg bg-[#f7d7b0]/35 text-[#b83d00] flex items-center justify-center"
                      : "w-8 h-8 mx-auto rounded-lg bg-teal-50 dark:bg-teal-950/60 text-[#006c4d] dark:text-teal-300 flex items-center justify-center"
                  }
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <p
                  className={
                    isSoc2
                      ? "text-xs font-bold text-stone-900"
                      : "text-xs font-bold text-navy-900 dark:text-white"
                  }
                >
                  {item.title}
                </p>
                <p
                  className={
                    isSoc2
                      ? "text-[11px] font-mono text-stone-600"
                      : "text-[11px] font-mono text-slate-600 dark:text-slate-300"
                  }
                >
                  Live workspace screen reviewed during demo
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-stone-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <MonitorPlay className="w-3 h-3" aria-hidden="true" />
                  <span>16:10 Official Capture Slot</span>
                </span>
                <a
                  href="#lead-form"
                  className={
                    isSoc2
                      ? "inline-flex items-center gap-0.5 font-semibold text-[#b83d00] hover:underline"
                      : "inline-flex items-center gap-0.5 font-semibold text-[#006c4d] dark:text-teal-300 hover:underline"
                  }
                >
                  <span>Request preview</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Card Copy & Highlights */}
            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <h3
                  className={
                    isSoc2
                      ? "text-sm sm:text-base font-bold text-stone-900"
                      : "text-sm sm:text-base font-bold text-navy-900 dark:text-white"
                  }
                >
                  {item.title}
                </h3>
                <p
                  className={
                    isSoc2
                      ? "text-xs text-stone-600 leading-relaxed"
                      : "text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                  }
                >
                  {item.caption}
                </p>
              </div>

              <ul
                className={
                  isSoc2
                    ? "pt-3 border-t border-stone-100 space-y-1 text-[11px] font-mono text-stone-700"
                    : "pt-3 border-t border-slate-100 dark:border-navy-800 space-y-1 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                }
              >
                {item.highlights.map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <span
                      className={
                        isSoc2
                          ? "w-1.5 h-1.5 rounded-full bg-[#ce4700] shrink-0"
                          : "w-1.5 h-1.5 rounded-full bg-[#006c4d] dark:bg-teal-400 shrink-0"
                      }
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
};
