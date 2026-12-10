import type { Metadata } from "next";
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  getLocaleConfig,
  buildLocalizedPath,
  type Locale,
} from "./config";
import { CORE_DICTIONARIES } from "./core";

export type SeoRouteKey = keyof (typeof CORE_DICTIONARIES)["en"]["seo"]["routes"];

const BASE_URL = "https://omnigrc.co";

export function buildLanguageAlternates(unlocalizedPath: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    const pathForLocale =
      unlocalizedPath === "/" ? `/${loc}` : `/${loc}${unlocalizedPath.startsWith("/") ? unlocalizedPath : `/${unlocalizedPath}`}`;
    languages[loc] = `${BASE_URL}${pathForLocale}`;
  }
  languages["x-default"] = `${BASE_URL}${unlocalizedPath === "/" ? "" : unlocalizedPath}`;
  return languages;
}

export function buildLocalizedMetadata(params: {
  locale: Locale;
  pathname: string;
  routeKey?: SeoRouteKey;
  titleOverride?: string;
  descriptionOverride?: string;
  noIndex?: boolean;
}): Metadata {
  const dict = CORE_DICTIONARIES[params.locale] ?? CORE_DICTIONARIES[DEFAULT_LOCALE];
  const routeEntry = params.routeKey ? dict.seo.routes[params.routeKey] : null;
  const title = params.titleOverride || routeEntry?.title || dict.seo.defaultTitle;
  const description =
    params.descriptionOverride || routeEntry?.description || dict.seo.defaultDescription;

  const localizedPath = buildLocalizedPath(params.pathname, params.locale);
  const canonicalUrl = `${BASE_URL}${localizedPath}`;
  const ogLocale = getLocaleConfig(params.locale).ogLocale;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: params.noIndex ? undefined : buildLanguageAlternates(params.pathname),
    },
    openGraph: {
      title: `${title} | OMNiGRC`,
      description,
      url: canonicalUrl,
      siteName: "OMNiGRC",
      locale: ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    ...(params.noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
