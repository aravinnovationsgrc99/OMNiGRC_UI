import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ATTRIBUTION_COOKIE_NAME,
  extractCampaignParams,
  hasCampaignParams,
  parseAttributionCookie,
  mergeAttribution,
  serializeAttributionCookie,
  getAttributionCookieOptions,
} from "@/lib/attribution";
import { isCampaignLandingPath } from "@/lib/campaigns";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_HEADER_NAME,
  ORG_LOCALE_COOKIE_NAME,
  PATHNAME_HEADER_NAME,
  USER_LOCALE_COOKIE_NAME,
  extractLocaleFromPathname,
  isValidLocale,
  resolveLocalePreference,
} from "@/i18n/config";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const rawPathname = request.nextUrl.pathname;
  const { locale: pathLocale, strippedPathname } = extractLocaleFromPathname(rawPathname);

  // Detect admin domain via environment variable or hostname pattern
  const isAdminDomain =
    process.env.NEXT_PUBLIC_SITE_MODE === "admin" ||
    host.startsWith("admin.") ||
    host.includes("admin.omnigrc.co");

  const resolvedLocale = resolveLocalePreference({
    urlLocale: pathLocale,
    userLocale: request.cookies.get(USER_LOCALE_COOKIE_NAME)?.value,
    orgLocale: request.cookies.get(ORG_LOCALE_COOKIE_NAME)?.value,
    cookieLocale: request.cookies.get(LOCALE_COOKIE_NAME)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER_NAME, resolvedLocale);
  requestHeaders.set(PATHNAME_HEADER_NAME, strippedPathname);

  // =========================================================================
  // 1. DEDICATED ADMIN SUBDOMAIN (admin.omnigrc.co)
  // =========================================================================
  if (isAdminDomain) {
    if (
      rawPathname.startsWith("/_next") ||
      rawPathname.startsWith("/api") ||
      rawPathname.includes(".") ||
      rawPathname === "/icon.svg" ||
      rawPathname === "/favicon.ico"
    ) {
      return NextResponse.next();
    }

    if (rawPathname === "/") {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    if (!rawPathname.startsWith("/admin")) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  // =========================================================================
  // 2. PUBLIC MARKETING DOMAIN (omnigrc.co)
  // =========================================================================
  if (strippedPathname.startsWith("/admin")) {
    const adminTarget = process.env.NEXT_PUBLIC_ADMIN_URL || "https://admin.omnigrc.co";
    return NextResponse.redirect(`${adminTarget}/admin/login`, 307);
  }

  // Bypass localization/attribution logic for APIs, Next internals, and static files
  if (
    rawPathname.startsWith("/api") ||
    rawPathname.startsWith("/_next") ||
    rawPathname.includes(".") ||
    rawPathname === "/favicon.ico" ||
    rawPathname === "/icon.svg"
  ) {
    return NextResponse.next();
  }

  // Allow optional ?lang=<code> override query param cleanly
  const langQuery = request.nextUrl.searchParams.get("lang");
  const effectiveLocale = isValidLocale(langQuery) ? langQuery : resolvedLocale;
  requestHeaders.set(LOCALE_HEADER_NAME, effectiveLocale);

  const isHttps =
    request.nextUrl.protocol === "https:" ||
    request.headers.get("x-forwarded-proto") === "https";

  // Build internal rewrite URL when URL carried /<locale> prefix (preserving query params & existing route tree)
  const makeForwardResponse = () => {
    if (pathLocale) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = strippedPathname;
      const res = NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } });
      res.cookies.set(LOCALE_COOKIE_NAME, pathLocale, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
        secure: isHttps,
      });
      return res;
    }
    const res = NextResponse.next({ request: { headers: requestHeaders } });
    if (isValidLocale(langQuery)) {
      res.cookies.set(LOCALE_COOKIE_NAME, langQuery, {
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
        secure: isHttps,
      });
    }
    return res;
  };

  // Campaign UTM / GCLID attribution preservation & direct campaign destinations
  const incomingParams = extractCampaignParams(request.nextUrl.searchParams);
  const isCampaignVisit = hasCampaignParams(incomingParams);

  if (isCampaignVisit) {
    const rawCookie = request.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value;
    const existingAttribution = parseAttributionCookie(rawCookie);
    const updatedAttribution = mergeAttribution(existingAttribution, incomingParams, strippedPathname);
    const serializedCookie = serializeAttributionCookie(updatedAttribution);
    const cookieOpts = getAttributionCookieOptions();

    const isDirectCampaignDestination =
      strippedPathname === "/demo" ||
      strippedPathname.startsWith("/demo/") ||
      strippedPathname === "/become-a-partner" ||
      strippedPathname.startsWith("/become-a-partner/") ||
      strippedPathname === "/compliance" ||
      strippedPathname.startsWith("/compliance/") ||
      strippedPathname.startsWith("/lp/") ||
      strippedPathname === "/lp";

    if (isDirectCampaignDestination) {
      const response = makeForwardResponse();
      response.cookies.set({
        name: cookieOpts.name,
        value: serializedCookie,
        maxAge: cookieOpts.maxAge,
        path: cookieOpts.path,
        sameSite: cookieOpts.sameSite,
        secure: cookieOpts.secure,
        httpOnly: cookieOpts.httpOnly,
      });
      return response;
    }

    const redirectUrl = new URL(
      pathLocale ? `/${pathLocale}/demo` : "/demo",
      request.url
    );
    redirectUrl.search = request.nextUrl.search;

    const response = NextResponse.redirect(redirectUrl, 307);
    response.cookies.set({
      name: cookieOpts.name,
      value: serializedCookie,
      maxAge: cookieOpts.maxAge,
      path: cookieOpts.path,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      httpOnly: cookieOpts.httpOnly,
    });
    return response;
  }

  // Preserve landing-page context when visitors navigate to dedicated campaign landing pages (/lp/*) without UTMs.
  // Skip Next.js RSC / <Link> prefetch requests so background prefetches never overwrite attribution cookies.
  const isPrefetch =
    request.headers.get("next-router-prefetch") === "1" ||
    request.headers.get("purpose") === "prefetch" ||
    request.headers.get("rsc") === "1";

  if (!isPrefetch && strippedPathname.startsWith("/lp/") && isCampaignLandingPath(strippedPathname)) {
    const rawCookie = request.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value;
    const existingAttribution = parseAttributionCookie(rawCookie);
    const updatedAttribution = mergeAttribution(existingAttribution, {}, strippedPathname);
    const serializedCookie = serializeAttributionCookie(updatedAttribution);
    const cookieOpts = getAttributionCookieOptions();

    const response = makeForwardResponse();
    response.cookies.set({
      name: cookieOpts.name,
      value: serializedCookie,
      maxAge: cookieOpts.maxAge,
      path: cookieOpts.path,
      sameSite: cookieOpts.sameSite,
      secure: cookieOpts.secure,
      httpOnly: cookieOpts.httpOnly,
    });
    return response;
  }

  return makeForwardResponse();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
