/**
 * Google Ads (AW-18503231155) conversion utility.
 * Relies strictly on real configured conversion labels from NEXT_PUBLIC_GOOGLE_ADS_* env vars
 * and requires a one-time verified form-submission token stored in sessionStorage.
 * Never fabricates conversion labels or fires duplicate conversions on page reload.
 */

export const GOOGLE_ADS_ID = "AW-18503231155";
export const PENDING_CONVERSION_STORAGE_KEY = "omnigrc_pending_demo_conversion";
export const FIRED_CONVERSIONS_STORAGE_KEY = "omnigrc_fired_conversions";

export interface PendingConversionRecord {
  sourcePage: string;
  submissionId: string;
  createdAt: number;
}

const MAX_PENDING_AGE_MS = 10 * 60 * 1000; // 10 minutes
const PLACEHOLDER_RE = /placeholder|your_|example|<|>/i;

function sanitizeLabel(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || PLACEHOLDER_RE.test(trimmed)) return null;
  return /^[A-Za-z0-9_-]{4,64}$/.test(trimmed) ? trimmed : null;
}

/**
 * Resolves the configured Google Ads conversion label for a source route.
 * Returns null if no real conversion label has been configured cleanly.
 */
export function resolveConfiguredConversionLabel(sourcePage: string): string | null {
  const globalLabel = sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL);

  if (sourcePage.startsWith("/lp/iso-27001")) {
    return sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_ISO_CONVERSION_LABEL) || globalLabel;
  }
  if (sourcePage.startsWith("/lp/iso-42001")) {
    return sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_ISO42001_CONVERSION_LABEL) || globalLabel;
  }
  if (sourcePage.startsWith("/lp/dpdp-compliance")) {
    return sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_DPDP_CONVERSION_LABEL) || globalLabel;
  }
  if (sourcePage.startsWith("/lp/soc-2")) {
    return sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_SOC2_CONVERSION_LABEL) || globalLabel;
  }
  if (sourcePage.startsWith("/lp/gdpr")) {
    return sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_GDPR_CONVERSION_LABEL) || globalLabel;
  }
  if (sourcePage.startsWith("/lp/hipaa")) {
    return sanitizeLabel(process.env.NEXT_PUBLIC_GOOGLE_ADS_HIPAA_CONVERSION_LABEL) || globalLabel;
  }
  return globalLabel;
}

/**
 * Records a pending conversion token strictly after a verified 2xx API submission.
 */
export function markPendingDemoConversion(sourcePage: string, submissionId?: string | null): void {
  if (typeof window === "undefined") return;
  try {
    const id =
      (typeof submissionId === "string" && submissionId.trim()) ||
      (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);

    const record: PendingConversionRecord = {
      sourcePage,
      submissionId: id,
      createdAt: Date.now(),
    };
    window.sessionStorage.setItem(PENDING_CONVERSION_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage unavailability gracefully
  }
}

/**
 * Consumes a pending conversion token once on /thank-you and emits an explicit gtag conversion
 * event ONLY when a valid configured label exists and this submissionId has not fired before.
 */
export function fireVerifiedDemoConversionOnce(): {
  fired: boolean;
  reason: "fired" | "no_pending_token" | "expired_token" | "already_fired" | "missing_label" | "gtag_unavailable";
  sendTo?: string;
  transactionId?: string;
} {
  if (typeof window === "undefined") {
    return { fired: false, reason: "gtag_unavailable" };
  }

  let pendingRaw: string | null = null;
  try {
    pendingRaw = window.sessionStorage.getItem(PENDING_CONVERSION_STORAGE_KEY);
    if (!pendingRaw) {
      return { fired: false, reason: "no_pending_token" };
    }
    window.sessionStorage.removeItem(PENDING_CONVERSION_STORAGE_KEY);
  } catch {
    return { fired: false, reason: "no_pending_token" };
  }

  let pending: PendingConversionRecord;
  try {
    pending = JSON.parse(pendingRaw);
  } catch {
    return { fired: false, reason: "no_pending_token" };
  }

  if (!pending?.submissionId || Date.now() - Number(pending.createdAt || 0) > MAX_PENDING_AGE_MS) {
    return { fired: false, reason: "expired_token" };
  }

  try {
    const firedRaw = window.sessionStorage.getItem(FIRED_CONVERSIONS_STORAGE_KEY);
    const firedList: string[] = firedRaw ? JSON.parse(firedRaw) : [];
    if (firedList.includes(pending.submissionId)) {
      return { fired: false, reason: "already_fired" };
    }

    const label = resolveConfiguredConversionLabel(pending.sourcePage || "/demo");
    if (!label) {
      return { fired: false, reason: "missing_label", transactionId: pending.submissionId };
    }

    const tagId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim() || GOOGLE_ADS_ID;
    const sendTo = `${tagId}/${label}`;

    if (typeof window.gtag !== "function") {
      return { fired: false, reason: "gtag_unavailable", sendTo, transactionId: pending.submissionId };
    }

    window.gtag("event", "conversion", {
      send_to: sendTo,
      transaction_id: pending.submissionId,
    });

    const updated = [...firedList.slice(-19), pending.submissionId];
    window.sessionStorage.setItem(FIRED_CONVERSIONS_STORAGE_KEY, JSON.stringify(updated));

    return { fired: true, reason: "fired", sendTo, transactionId: pending.submissionId };
  } catch {
    return { fired: false, reason: "gtag_unavailable" };
  }
}
