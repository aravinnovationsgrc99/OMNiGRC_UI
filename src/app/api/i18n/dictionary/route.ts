import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, isValidLocale } from "@/i18n/config";
import { loadPhraseDictionary } from "@/i18n/server";

export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale");
  if (!isValidLocale(locale)) {
    return NextResponse.json({ success: false, error: "Unsupported locale." }, { status: 400 });
  }
  if (locale === DEFAULT_LOCALE) {
    return NextResponse.json(
      { success: true, locale, dictionary: {} },
      { headers: { "Cache-Control": "public, max-age=86400" } }
    );
  }

  const dictionary = await loadPhraseDictionary(locale);
  return NextResponse.json(
    { success: true, locale, dictionary },
    { headers: { "Cache-Control": "public, max-age=86400" } }
  );
}
