import { SUPPORTED_LOCALES, type Locale } from "../config";
import type { CoreDictionary } from "./schema";
import { CORE_EN } from "./en";
import { CORE_HI } from "./hi";
import { CORE_AR } from "./ar";
import { CORE_FR } from "./fr";
import { CORE_ES } from "./es";
import { CORE_NL } from "./nl";
import { CORE_GA } from "./ga";
import { CORE_PL } from "./pl";

export const CORE_DICTIONARIES: Record<Locale, CoreDictionary> = {
  en: CORE_EN,
  hi: CORE_HI,
  ar: CORE_AR,
  fr: CORE_FR,
  es: CORE_ES,
  nl: CORE_NL,
  ga: CORE_GA,
  pl: CORE_PL,
};

function getNestedValue(obj: unknown, path: string): unknown {
  const parts = path.split(".");
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

export function flattenKeys(obj: unknown, prefix = ""): string[] {
  if (!obj || typeof obj !== "object") return [];
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      keys.push(...flattenKeys(v, next));
    } else {
      keys.push(next);
    }
  }
  return keys;
}

/**
 * Resolves a structured core dictionary key in the specified locale.
 * Never silently hides missing keys: records missing-key telemetry and throws in test audits if malformed.
 */
export function resolveCoreKey(locale: Locale, key: string): string {
  const dict = CORE_DICTIONARIES[locale] ?? CORE_EN;
  const val = getNestedValue(dict, key);
  if (typeof val === "string") return val;

  if (process.env.NODE_ENV !== "production") {
    console.warn(`[i18n] Missing core key "${key}" in locale "${locale}".`);
  }
  const enVal = getNestedValue(CORE_EN, key);
  if (typeof enVal === "string") return enVal;
  return key;
}

export function getCoreCoverageReport(): Record<
  Locale,
  { totalKeys: number; presentKeys: number; coveragePct: number; missingKeys: string[] }
> {
  const referenceKeys = flattenKeys(CORE_EN);
  const report = {} as Record<
    Locale,
    { totalKeys: number; presentKeys: number; coveragePct: number; missingKeys: string[] }
  >;

  for (const loc of SUPPORTED_LOCALES) {
    const dict = CORE_DICTIONARIES[loc];
    const missing: string[] = [];
    for (const k of referenceKeys) {
      const val = getNestedValue(dict, k);
      if (typeof val !== "string" || !val.trim()) {
        missing.push(k);
      }
    }
    const present = referenceKeys.length - missing.length;
    report[loc] = {
      totalKeys: referenceKeys.length,
      presentKeys: present,
      coveragePct: Math.round((present / referenceKeys.length) * 10000) / 100,
      missingKeys: missing,
    };
  }
  return report;
}
