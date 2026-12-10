import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  LOCALE_HEADER_NAME,
  ORG_LOCALE_COOKIE_NAME,
  PATHNAME_HEADER_NAME,
  USER_LOCALE_COOKIE_NAME,
  getLocaleConfig,
  resolveLocalePreference,
  type Locale,
} from "./config";
import { CORE_DICTIONARIES, resolveCoreKey } from "./core";

export type PhraseDictionary = Record<string, string>;

export async function loadPhraseDictionary(locale: Locale): Promise<PhraseDictionary> {
  if (locale === DEFAULT_LOCALE) return {};
  try {
    const mod = await import(`./dictionaries/${locale}.json`);
    return (mod.default || mod) as PhraseDictionary;
  } catch {
    return {};
  }
}

export async function resolveServerLocale(): Promise<{
  locale: Locale;
  pathname: string;
  dir: "ltr" | "rtl";
}> {
  const headerStore = await headers();
  const cookieStore = await cookies();

  const urlLocale = headerStore.get(LOCALE_HEADER_NAME);
  const pathname = headerStore.get(PATHNAME_HEADER_NAME) || "/";
  const acceptLanguage = headerStore.get("accept-language");

  const userLocale = cookieStore.get(USER_LOCALE_COOKIE_NAME)?.value;
  const orgLocale = cookieStore.get(ORG_LOCALE_COOKIE_NAME)?.value;
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;

  const locale = resolveLocalePreference({
    urlLocale,
    userLocale,
    orgLocale,
    cookieLocale,
    acceptLanguage,
  });

  return {
    locale,
    pathname,
    dir: getLocaleConfig(locale).dir,
  };
}

export async function getServerI18n() {
  const { locale, pathname, dir } = await resolveServerLocale();
  const dict = CORE_DICTIONARIES[locale] ?? CORE_DICTIONARIES[DEFAULT_LOCALE];
  const phrases = await loadPhraseDictionary(locale);

  const t = (key: string): string => resolveCoreKey(locale, key);
  const tPhrase = (englishText: string): string => {
    if (locale === DEFAULT_LOCALE) return englishText;
    const normalized = englishText.replace(/\s+/g, " ").trim();
    return phrases[normalized] || phrases[englishText] || englishText;
  };

  return {
    locale,
    pathname,
    dir,
    dict,
    phrases,
    t,
    tPhrase,
  };
}
