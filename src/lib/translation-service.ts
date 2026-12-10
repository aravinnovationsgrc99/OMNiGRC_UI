import { createHash } from "crypto";
import { DEFAULT_LOCALE, isValidLocale, type Locale } from "@/i18n/config";

export type TranslationPolicyTier = "PUBLIC_CONTENT" | "INTERNAL_GRC" | "RESTRICTED_PII";

export interface DynamicTranslateRequest {
  text: string;
  targetLocale: Locale;
  sourceLocale?: Locale;
  policyTier?: TranslationPolicyTier;
  context?: string;
}

export interface DynamicTranslateResult {
  translatedText: string;
  cached: boolean;
  provider: "STATIC_CACHE" | "EXTERNAL_API" | "PASSTHROUGH_BLOCKED";
  policyBlocked?: boolean;
  reason?: string;
}

const serverTranslationCache = new Map<string, string>();

const SENSITIVE_PII_PATTERNS = [
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, // Emails
  /\+?\d[\d\s()-]{7,15}\d/, // Phone numbers
  /\b(?:audit_evidence|confidential_evidence|customer_tenant_id|password_hash|api_key|service_role)\b/i,
];

function computeCacheKey(source: Locale, target: Locale, text: string): string {
  return createHash("sha256").update(`${source}:${target}:${text}`).digest("hex");
}

/**
 * Evaluates data-protection guardrails before forwarding any dynamic text externally.
 * Confidential GRC evidence, personal data (PII), and internal tenant records are never sent externally.
 */
export function evaluateTranslationPolicy(
  text: string,
  tier: TranslationPolicyTier = "PUBLIC_CONTENT"
): { allowed: boolean; reason?: string } {
  if (tier !== "PUBLIC_CONTENT") {
    return {
      allowed: false,
      reason: `External translation disabled by policy for tier: ${tier}`,
    };
  }
  for (const rx of SENSITIVE_PII_PATTERNS) {
    if (rx.test(text)) {
      return {
        allowed: false,
        reason: "Potential PII or sensitive credential pattern detected; external translation blocked.",
      };
    }
  }
  return { allowed: true };
}

/**
 * Server-only dynamic translation helper for public dynamic content (e.g., blog articles).
 * Never exposes provider credentials to client code and uses deterministic hash caching.
 */
export async function translateDynamicPublicText(
  req: DynamicTranslateRequest
): Promise<DynamicTranslateResult> {
  const source = req.sourceLocale || DEFAULT_LOCALE;
  const target = isValidLocale(req.targetLocale) ? req.targetLocale : DEFAULT_LOCALE;

  if (!req.text.trim() || source === target) {
    return {
      translatedText: req.text,
      cached: true,
      provider: "STATIC_CACHE",
    };
  }

  const policy = evaluateTranslationPolicy(req.text, req.policyTier || "PUBLIC_CONTENT");
  if (!policy.allowed) {
    return {
      translatedText: req.text,
      cached: false,
      provider: "PASSTHROUGH_BLOCKED",
      policyBlocked: true,
      reason: policy.reason,
    };
  }

  const key = computeCacheKey(source, target, req.text);
  const hit = serverTranslationCache.get(key);
  if (hit) {
    return {
      translatedText: hit,
      cached: true,
      provider: "STATIC_CACHE",
    };
  }

  // Check optional server-only external translation endpoint (never leaked to NEXT_PUBLIC_)
  const apiUrl = process.env.OMNIGRC_TRANSLATION_API_URL?.trim();
  const apiKey = process.env.OMNIGRC_TRANSLATION_API_KEY?.trim();

  if (!apiUrl || !apiKey) {
    return {
      translatedText: req.text,
      cached: false,
      provider: "PASSTHROUGH_BLOCKED",
      reason:
        "External dynamic translation API credentials (OMNIGRC_TRANSLATION_API_URL / OMNIGRC_TRANSLATION_API_KEY) not configured on server.",
    };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      signal: controller.signal,
      body: JSON.stringify({
        q: req.text,
        source,
        target,
        format: "text",
      }),
    });
    clearTimeout(timeout);

    if (!res.ok) {
      return {
        translatedText: req.text,
        cached: false,
        provider: "PASSTHROUGH_BLOCKED",
        reason: `External translation HTTP ${res.status}`,
      };
    }

    const payload = await res.json().catch(() => null);
    const translated =
      payload?.translatedText ||
      payload?.data?.translations?.[0]?.translatedText ||
      req.text;

    serverTranslationCache.set(key, translated);
    return {
      translatedText: translated,
      cached: false,
      provider: "EXTERNAL_API",
    };
  } catch {
    return {
      translatedText: req.text,
      cached: false,
      provider: "PASSTHROUGH_BLOCKED",
      reason: "External translation provider unreachable.",
    };
  }
}
