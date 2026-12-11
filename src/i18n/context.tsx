"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  NON_LOCALIZED_PREFIXES,
  buildLocalizedPath,
  extractLocaleFromPathname,
  getLocaleConfig,
  isValidLocale,
  type Locale,
  type LocaleConfig,
} from "./config";
import { CORE_DICTIONARIES, resolveCoreKey } from "./core";
import {
  compareLocaleStrings,
  formatLocaleCurrency,
  formatLocaleDate,
  formatLocaleDateTime,
  formatLocaleNumber,
  formatLocalePercent,
  selectPluralForm,
  type PluralForms,
} from "./formatters";

export type Phrasebook = Record<string, string>;

interface LanguageContextValue {
  locale: Locale;
  localeConfig: LocaleConfig;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  isSwitching: boolean;
  phrasebook: Phrasebook;
  setLocale: (nextLocale: Locale, options?: { scope?: "user" | "org" | "browser" }) => Promise<void>;
  t: (key: string, vars?: Record<string, string | number>) => string;
  tPhrase: (englishText: string) => string;
  formatDate: (date: Date | string | number, options?: Intl.DateTimeFormatOptions) => string;
  formatDateTime: (date: Date | string | number) => string;
  formatNumber: (value: number, options?: Intl.NumberFormatOptions) => string;
  formatPercent: (value: number, decimals?: number) => string;
  formatCurrency: (amount: number, currency?: string) => string;
  plural: (count: number, forms: PluralForms) => string;
  compareStrings: (a: string, b: string) => number;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const clientPhrasebookCache: Partial<Record<Locale, Phrasebook>> = {};

function decodeEntityLite(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rdquo;/g, "”")
    .replace(/&ldquo;/g, "“")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&rarr;/g, "→")
    .replace(/&larr;/g, "←")
    .replace(/\s+/g, " ")
    .trim();
}

export const LanguageProvider: React.FC<{
  initialLocale: Locale;
  initialPhrasebook?: Phrasebook;
  children: React.ReactNode;
}> = ({ initialLocale, initialPhrasebook = {}, children }) => {
  const router = useRouter();
  const pathname = usePathname() || "/";

  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [phrasebook, setPhrasebook] = useState<Phrasebook>(() => {
    if (initialLocale !== DEFAULT_LOCALE && Object.keys(initialPhrasebook).length > 0) {
      clientPhrasebookCache[initialLocale] = initialPhrasebook;
    }
    return initialPhrasebook;
  });
  const [isSwitching, setIsSwitching] = useState(false);

  // Sync HTML attributes & cache when route pathname changes (e.g. direct URL load or Back/Forward)
  useEffect(() => {
    const { locale: urlLocale } = extractLocaleFromPathname(pathname);
    const active = urlLocale && isValidLocale(urlLocale) ? urlLocale : locale;
    const cfg = getLocaleConfig(active);
    document.documentElement.lang = cfg.code;
    document.documentElement.dir = cfg.dir;
    if (active !== locale) {
      setLocaleState(active);
      if (active === DEFAULT_LOCALE) {
        setPhrasebook({});
      } else {
        void fetchPhrasebook(active).then(setPhrasebook);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Restore saved localStorage preference when unprefixed default was loaded anonymously
  useEffect(() => {
    try {
      const { locale: urlLocale } = extractLocaleFromPathname(window.location.pathname);
      if (urlLocale) return;
      const hasCookie = document.cookie.includes(`${LOCALE_COOKIE_NAME}=`);
      if (hasCookie) return;
      const saved = window.localStorage.getItem(LOCALE_COOKIE_NAME);
      if (isValidLocale(saved) && saved !== locale) {
        void setLocale(saved);
      }
    } catch {}
    // Run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPhrasebook = useCallback(async (target: Locale): Promise<Phrasebook> => {
    if (target === DEFAULT_LOCALE) return {};
    if (clientPhrasebookCache[target]) return clientPhrasebookCache[target]!;
    try {
      const res = await fetch(`/api/i18n/dictionary?locale=${target}`, {
        cache: "force-cache",
      });
      if (!res.ok) return {};
      const data = await res.json();
      const map = (data?.dictionary || {}) as Phrasebook;
      clientPhrasebookCache[target] = map;
      return map;
    } catch {
      return {};
    }
  }, []);

  const setLocale = useCallback(
    async (nextLocale: Locale, options?: { scope?: "user" | "org" | "browser" }) => {
      if (!isValidLocale(nextLocale)) return;
      setIsSwitching(true);

      try {
        const [loadedPhrases] = await Promise.all([
          fetchPhrasebook(nextLocale),
          fetch("/api/preferences/locale", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              locale: nextLocale,
              scope: options?.scope || "browser",
            }),
          }).catch(() => null),
        ]);

        try {
          window.localStorage.setItem(LOCALE_COOKIE_NAME, nextLocale);
          document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
        } catch {}

        const cfg = getLocaleConfig(nextLocale);
        document.documentElement.lang = cfg.code;
        document.documentElement.dir = cfg.dir;

        setPhrasebook(loadedPhrases);
        setLocaleState(nextLocale);

        const currentPath = window.location.pathname || "/";
        const search = window.location.search || "";
        const { strippedPathname } = extractLocaleFromPathname(currentPath);
        const isSystemOrCampaignUnprefixed =
          NON_LOCALIZED_PREFIXES.some((p) => strippedPathname.startsWith(p)) ||
          strippedPathname.startsWith("/lp/") ||
          strippedPathname.startsWith("/demo") ||
          strippedPathname.startsWith("/thank-you") ||
          strippedPathname.startsWith("/partnership-thank-you");

        if (isSystemOrCampaignUnprefixed) {
          router.refresh();
        } else {
          const targetPath = buildLocalizedPath(currentPath, nextLocale);
          if (targetPath !== currentPath) {
            router.push(`${targetPath}${search}`);
          } else {
            router.refresh();
          }
        }
      } finally {
        setIsSwitching(false);
      }
    },
    [fetchPhrasebook, router]
  );

  const localeConfig = useMemo(() => getLocaleConfig(locale), [locale]);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let text = resolveCoreKey(locale, key);
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          text = text.replace(new RegExp(`\\{\\{${k}\\}\\}`, "g"), String(v));
        }
      }
      return text;
    },
    [locale]
  );

  const tPhrase = useCallback(
    (englishText: string) => {
      if (locale === DEFAULT_LOCALE) return englishText;
      const normalized = decodeEntityLite(englishText);
      return phrasebook[normalized] || phrasebook[englishText] || englishText;
    },
    [locale, phrasebook]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      localeConfig,
      dir: localeConfig.dir,
      isRtl: localeConfig.dir === "rtl",
      isSwitching,
      phrasebook,
      setLocale,
      t,
      tPhrase,
      formatDate: (d, opts) => formatLocaleDate(d, locale, opts),
      formatDateTime: (d) => formatLocaleDateTime(d, locale),
      formatNumber: (v, opts) => formatLocaleNumber(v, locale, opts),
      formatPercent: (v, dec) => formatLocalePercent(v, locale, dec),
      formatCurrency: (a, c) => formatLocaleCurrency(a, locale, c),
      plural: (c, f) => selectPluralForm(c, f, locale),
      compareStrings: (a, b) => compareLocaleStrings(a, b, locale),
    }),
    [locale, localeConfig, isSwitching, phrasebook, setLocale, t, tPhrase]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useI18n(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    // Graceful SSR/isolated test fallback using English core dictionary
    const cfg = getLocaleConfig(DEFAULT_LOCALE);
    return {
      locale: DEFAULT_LOCALE,
      localeConfig: cfg,
      dir: cfg.dir,
      isRtl: false,
      isSwitching: false,
      phrasebook: {},
      setLocale: async () => {},
      t: (key: string) => {
        const d = CORE_DICTIONARIES[DEFAULT_LOCALE];
        void d;
        return resolveCoreKey(DEFAULT_LOCALE, key);
      },
      tPhrase: (text: string) => text,
      formatDate: (d, opts) => formatLocaleDate(d, DEFAULT_LOCALE, opts),
      formatDateTime: (d) => formatLocaleDateTime(d, DEFAULT_LOCALE),
      formatNumber: (v, opts) => formatLocaleNumber(v, DEFAULT_LOCALE, opts),
      formatPercent: (v, dec) => formatLocalePercent(v, DEFAULT_LOCALE, dec),
      formatCurrency: (a, c) => formatLocaleCurrency(a, DEFAULT_LOCALE, c),
      plural: (c, f) => selectPluralForm(c, f, DEFAULT_LOCALE),
      compareStrings: (a, b) => compareLocaleStrings(a, b, DEFAULT_LOCALE),
    };
  }
  return ctx;
}
