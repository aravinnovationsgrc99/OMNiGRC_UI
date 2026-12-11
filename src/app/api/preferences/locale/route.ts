import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE_NAME,
  ORG_LOCALE_COOKIE_NAME,
  USER_LOCALE_COOKIE_NAME,
  isValidLocale,
  parseAcceptLanguageHeader,
  resolveLocalePreference,
} from "@/i18n/config";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { createSupabaseServerClient, getSupabaseServiceRoleClient } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  const userLocale = request.cookies.get(USER_LOCALE_COOKIE_NAME)?.value;
  const orgLocale = request.cookies.get(ORG_LOCALE_COOKIE_NAME)?.value;
  const acceptLanguage = request.headers.get("accept-language");

  const resolved = resolveLocalePreference({
    userLocale,
    orgLocale,
    cookieLocale,
    acceptLanguage,
  });

  return NextResponse.json({
    locale: resolved,
    browserSuggested: parseAcceptLanguageHeader(acceptLanguage) || DEFAULT_LOCALE,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const requestedLocale = body?.locale;
    const scope: "user" | "org" | "browser" =
      body?.scope === "org" ? "org" : body?.scope === "user" ? "user" : "browser";

    if (!isValidLocale(requestedLocale)) {
      return NextResponse.json(
        { success: false, error: "Unsupported locale code." },
        { status: 400 }
      );
    }

    const isAdmin = await isAuthenticatedAdmin();
    let persistedToDatabase = false;

    // If user is authenticated via Supabase / admin session, mirror preference in user metadata safely
    if (isAdmin && process.env.NEXT_PUBLIC_SUPABASE_URL) {
      try {
        const supabase = process.env.SUPABASE_SERVICE_ROLE_KEY
          ? getSupabaseServiceRoleClient()
          : createSupabaseServerClient();
        const { data } = await supabase.auth.getUser();
        if (data?.user?.id) {
          await supabase.auth.admin?.updateUserById(data.user.id, {
            user_metadata: {
              ...data.user.user_metadata,
              preferred_locale: requestedLocale,
            },
          });
          persistedToDatabase = true;
        }
      } catch {
        // Fallback smoothly to encrypted/http-cookie persistence
      }
    }

    const response = NextResponse.json({
      success: true,
      locale: requestedLocale,
      persistedToDatabase,
    });

    const isHttps =
      request.nextUrl.protocol === "https:" ||
      request.headers.get("x-forwarded-proto") === "https";

    const cookieOpts = {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax" as const,
      secure: isHttps,
    };

    response.cookies.set(LOCALE_COOKIE_NAME, requestedLocale, cookieOpts);
    if (isAdmin || scope === "user") {
      response.cookies.set(USER_LOCALE_COOKIE_NAME, requestedLocale, cookieOpts);
    }
    if (scope === "org") {
      response.cookies.set(ORG_LOCALE_COOKIE_NAME, requestedLocale, cookieOpts);
    }

    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: "Unable to save language preference." },
      { status: 500 }
    );
  }
}
