"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { useI18n } from "@/i18n/context";

const originalTextMap = new WeakMap<Text, string>();
const originalAttrMap = new WeakMap<Element, Record<string, string>>();
const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE", "BDI"]);
const TRANSLATED_ATTRS = ["placeholder", "aria-label", "title"] as const;

function normalizeWhitespace(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

function shouldSkipText(s: string): boolean {
  if (!s || s.length < 2) return true;
  if (/^[0-9\s.,:%+\-×/()]+$/.test(s)) return true;
  if (/^(https?:\/\/|mailto:|\/)/.test(s)) return true;
  if (!/[a-zA-Z\u0600-\u06FF\u0900-\u097F]/.test(s)) return true;
  return false;
}

/**
 * Synchronizes every static DOM text node & form attribute against the active pre-translated
 * phrasebook while preserving official code/BDI spans and allowing lossless locale switching.
 */
export const DomI18nSync: React.FC = () => {
  const { locale, phrasebook, isSwitching } = useI18n();
  const pathname = usePathname();

  useEffect(() => {
    if (typeof document === "undefined" || isSwitching) return;

    const applyTranslationPass = () => {
      const root = document.body;
      if (!root) return;

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
          if (parent.closest("[data-no-i18n='true']")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      let current: Node | null;
      while ((current = walker.nextNode())) {
        const textNode = current as Text;
        const raw = textNode.nodeValue || "";
        if (shouldSkipText(normalizeWhitespace(raw))) continue;

        if (!originalTextMap.has(textNode)) {
          // Record original English source once (even if already rendered by SSR in target locale)
          originalTextMap.set(textNode, raw);
        }

        const sourceRaw = originalTextMap.get(textNode) || raw;
        const trimmed = normalizeWhitespace(sourceRaw);

        if (locale === DEFAULT_LOCALE) {
          if (raw !== sourceRaw && phrasebook[trimmed] === undefined) {
            // Leave SSR-native strings untouched unless previously mapped here
          }
          if (textNode.nodeValue !== sourceRaw) {
            textNode.nodeValue = sourceRaw;
          }
          continue;
        }

        const translated = phrasebook[trimmed];
        if (translated && translated !== trimmed) {
          const lead = sourceRaw.match(/^\s*/)?.[0] || "";
          const trail = sourceRaw.match(/\s*$/)?.[0] || "";
          const formatted = `${lead}${translated}${trail}`;
          if (textNode.nodeValue !== formatted) {
            textNode.nodeValue = formatted;
          }
        }
      }

      // Synchronize translatable attributes (placeholders, aria-labels, titles)
      const elements = root.querySelectorAll(
        "input[placeholder], textarea[placeholder], [aria-label], [title]"
      );
      elements.forEach((el) => {
        if (el.closest("[data-no-i18n='true']")) return;
        let originals = originalAttrMap.get(el);
        if (!originals) {
          originals = {};
          originalAttrMap.set(el, originals);
        }

        for (const attr of TRANSLATED_ATTRS) {
          const curVal = el.getAttribute(attr);
          if (!curVal) continue;
          if (!(attr in originals)) {
            originals[attr] = curVal;
          }
          const origVal = originals[attr];
          if (locale === DEFAULT_LOCALE) {
            if (curVal !== origVal) el.setAttribute(attr, origVal);
          } else {
            const norm = normalizeWhitespace(origVal);
            const translated = phrasebook[norm];
            if (translated && curVal !== translated) {
              el.setAttribute(attr, translated);
            }
          }
        }
      });
    };

    const rafId = window.requestAnimationFrame(applyTranslationPass);

    let debounceTimer: number | null = null;
    const observer = new MutationObserver(() => {
      if (debounceTimer) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(applyTranslationPass, 40);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (debounceTimer) window.clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [locale, phrasebook, pathname, isSwitching]);

  return null;
};
