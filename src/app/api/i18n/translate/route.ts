import { NextRequest, NextResponse } from "next/server";
import { isValidLocale } from "@/i18n/config";
import { translateDynamicPublicText, type TranslationPolicyTier } from "@/lib/translation-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const text = typeof body?.text === "string" ? body.text : "";
    const targetLocale = body?.targetLocale;
    const sourceLocale = isValidLocale(body?.sourceLocale) ? body.sourceLocale : "en";
    const policyTier: TranslationPolicyTier =
      body?.policyTier === "INTERNAL_GRC" || body?.policyTier === "RESTRICTED_PII"
        ? body.policyTier
        : "PUBLIC_CONTENT";

    if (!text.trim()) {
      return NextResponse.json({ success: false, error: "Text is required." }, { status: 400 });
    }
    if (!isValidLocale(targetLocale)) {
      return NextResponse.json({ success: false, error: "Unsupported targetLocale." }, { status: 400 });
    }
    if (text.length > 8000) {
      return NextResponse.json(
        { success: false, error: "Text exceeds maximum dynamic translation payload size." },
        { status: 413 }
      );
    }

    const result = await translateDynamicPublicText({
      text,
      sourceLocale,
      targetLocale,
      policyTier,
    });

    if (result.policyBlocked) {
      return NextResponse.json(
        {
          success: false,
          error: result.reason,
          policyBlocked: true,
        },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      translatedText: result.translatedText,
      cached: result.cached,
      provider: result.provider,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Translation service error." },
      { status: 500 }
    );
  }
}
