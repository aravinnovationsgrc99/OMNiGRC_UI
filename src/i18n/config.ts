export const SUPPORTED_LOCALES = ["en", "hi", "ar", "fr", "es", "nl", "ga", "pl"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE_NAME = "omnigrc_locale";
export const USER_LOCALE_COOKIE_NAME = "omnigrc_user_locale";
export const ORG_LOCALE_COOKIE_NAME = "omnigrc_org_locale";
export const LOCALE_HEADER_NAME = "x-omnigrc-locale";
export const PATHNAME_HEADER_NAME = "x-omnigrc-pathname";

export interface LocaleConfig {
  code: Locale;
  shortCode: string;
  englishName: string;
  nativeName: string;
  bcp47: string;
  dir: "ltr" | "rtl";
  ogLocale: string;
  defaultCurrency: string;
  fontClass: string;
}

export const LOCALE_CONFIGS: Record<Locale, LocaleConfig> = {
  en: {
    code: "en",
    shortCode: "EN",
    englishName: "English",
    nativeName: "English",
    bcp47: "en-US",
    dir: "ltr",
    ogLocale: "en_US",
    defaultCurrency: "USD",
    fontClass: "font-sans",
  },
  hi: {
    code: "hi",
    shortCode: "HI",
    englishName: "Hindi",
    nativeName: "हिन्दी",
    bcp47: "hi-IN",
    dir: "ltr",
    ogLocale: "hi_IN",
    defaultCurrency: "INR",
    fontClass: "font-devanagari",
  },
  ar: {
    code: "ar",
    shortCode: "AR",
    englishName: "Arabic",
    nativeName: "العربية",
    bcp47: "ar-SA",
    dir: "rtl",
    ogLocale: "ar_SA",
    defaultCurrency: "SAR",
    fontClass: "font-arabic",
  },
  fr: {
    code: "fr",
    shortCode: "FR",
    englishName: "French",
    nativeName: "Français",
    bcp47: "fr-FR",
    dir: "ltr",
    ogLocale: "fr_FR",
    defaultCurrency: "EUR",
    fontClass: "font-sans",
  },
  es: {
    code: "es",
    shortCode: "ES",
    englishName: "Spanish",
    nativeName: "Español",
    bcp47: "es-ES",
    dir: "ltr",
    ogLocale: "es_ES",
    defaultCurrency: "EUR",
    fontClass: "font-sans",
  },
  nl: {
    code: "nl",
    shortCode: "NL",
    englishName: "Dutch",
    nativeName: "Nederlands",
    bcp47: "nl-NL",
    dir: "ltr",
    ogLocale: "nl_NL",
    defaultCurrency: "EUR",
    fontClass: "font-sans",
  },
  ga: {
    code: "ga",
    shortCode: "GA",
    englishName: "Irish",
    nativeName: "Gaeilge",
    bcp47: "ga-IE",
    dir: "ltr",
    ogLocale: "ga_IE",
    defaultCurrency: "EUR",
    fontClass: "font-sans",
  },
  pl: {
    code: "pl",
    shortCode: "PL",
    englishName: "Polish",
    nativeName: "Polski",
    bcp47: "pl-PL",
    dir: "ltr",
    ogLocale: "pl_PL",
    defaultCurrency: "PLN",
    fontClass: "font-sans",
  },
};

export const NON_LOCALIZED_PREFIXES = ["/api/", "/admin", "/_next/"];

export function isValidLocale(value: unknown): value is Locale {
  return typeof value === "string" && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function normalizeLocale(value: unknown, fallback: Locale = DEFAULT_LOCALE): Locale {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim().toLowerCase();
  if (isValidLocale(trimmed)) return trimmed;
  const base = trimmed.split(/[-_]/)[0];
  return isValidLocale(base) ? base : fallback;
}

export function getLocaleConfig(locale: Locale): LocaleConfig {
  return LOCALE_CONFIGS[locale] ?? LOCALE_CONFIGS[DEFAULT_LOCALE];
}

export function isRtlLocale(locale: Locale): boolean {
  return getLocaleConfig(locale).dir === "rtl";
}

/**
 * Extracts optional /<locale> prefix from a pathname.
 */
export function extractLocaleFromPathname(pathname: string): {
  locale: Locale | null;
  strippedPathname: string;
} {
  const segments = pathname.split("/");
  const maybeLocale = segments[1]?.toLowerCase();
  if (isValidLocale(maybeLocale)) {
    const rest = `/${segments.slice(2).join("/")}`;
    return {
      locale: maybeLocale,
      strippedPathname: rest === "/" ? "/" : rest.replace(/\/+$/, "") || "/",
    };
  }
  return {
    locale: null,
    strippedPathname: pathname || "/",
  };
}

/**
 * Builds an indexable locale-prefixed URL path (leaving unprefixed system/admin routes untouched).
 */
export function buildLocalizedPath(pathname: string, targetLocale: Locale): string {
  const { strippedPathname } = extractLocaleFromPathname(pathname || "/");
  if (NON_LOCALIZED_PREFIXES.some((prefix) => strippedPathname.startsWith(prefix))) {
    return strippedPathname;
  }
  if (targetLocale === DEFAULT_LOCALE && !pathname.startsWith("/en/") && pathname !== "/en") {
    return strippedPathname;
  }
  return strippedPathname === "/" ? `/${targetLocale}` : `/${targetLocale}${strippedPathname}`;
}

export function parseAcceptLanguageHeader(headerValue: string | null | undefined): Locale | null {
  if (!headerValue) return null;
  const candidates = headerValue
    .split(",")
    .map((part) => {
      const [langPart, qPart] = part.trim().split(";q=");
      const q = qPart ? parseFloat(qPart) : 1.0;
      return { lang: langPart.toLowerCase(), q: Number.isFinite(q) ? q : 0 };
    })
    .sort((a, b) => b.q - a.q);

  for (const item of candidates) {
    const match = normalizeLocale(item.lang, DEFAULT_LOCALE);
    const exactBase = item.lang.split("-")[0];
    if (isValidLocale(exactBase)) return match;
  }
  return null;
}

/**
 * Resolves effective locale using enterprise preference hierarchy:
 * URL prefix -> authenticated user preference -> organization default -> cookie -> browser header -> English.
 */
export function resolveLocalePreference(sources: {
  urlLocale?: string | null;
  userLocale?: string | null;
  orgLocale?: string | null;
  cookieLocale?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  if (isValidLocale(sources.urlLocale)) return sources.urlLocale;
  if (isValidLocale(sources.userLocale)) return sources.userLocale;
  if (isValidLocale(sources.orgLocale)) return sources.orgLocale;
  if (isValidLocale(sources.cookieLocale)) return sources.cookieLocale;
  const browserMatch = parseAcceptLanguageHeader(sources.acceptLanguage);
  if (browserMatch) return browserMatch;
  return DEFAULT_LOCALE;
}
