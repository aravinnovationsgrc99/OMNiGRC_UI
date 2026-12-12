import { NextRequest, NextResponse } from "next/server";
import { createHash, randomUUID } from "crypto";
import {
  createSupabaseServerClient,
  getSupabaseServiceRoleClient,
  getSupabaseDiagnostics,
} from "@/lib/supabase-server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { RequestType } from "@/lib/demo-requests";
import {
  ATTRIBUTION_COOKIE_NAME,
  parseAttributionCookie,
  sanitizeParam,
  CampaignParamKey,
  CAMPAIGN_PARAM_KEYS,
} from "@/lib/attribution";
import { matchCampaignByToken, resolveCampaign } from "@/lib/campaigns";
import { dispatchLeadNotification } from "@/lib/lead-notifications";

const VALID_REQUEST_TYPES: RequestType[] = ["DEMO", "WALKTHROUGH", "CONTACT", "NEWSLETTER"];

const BLOCKED_PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "outlook.com", "hotmail.com", "live.com", "msn.com",
  "yahoo.com", "ymail.com", "rocketmail.com", "yahoo.co.uk", "yahoo.co.in",
  "icloud.com", "me.com", "mac.com", "aol.com", "aim.com", "proton.me", "protonmail.com",
  "pm.me", "zoho.com", "zohomail.com", "mail.com", "gmx.com", "gmx.net", "yandex.com",
  "yandex.ru", "rediffmail.com", "tutanota.com", "tutamail.com", "fastmail.com", "hushmail.com", "inbox.com",
]);

function getPositiveIntEnv(name: string, fallback: number): number {
  const raw = Number(process.env[name]);
  return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : fallback;
}

function getAdminDbClient() {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      return getSupabaseServiceRoleClient();
    } catch {
      return createSupabaseServerClient();
    }
  }
  return createSupabaseServerClient();
}

function getDemoWriteClient() {
  if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return createSupabaseServerClient();
  }
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return getSupabaseServiceRoleClient();
  }
  return createSupabaseServerClient();
}

function extractClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function hashIdentifier(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 24);
}

/**
 * Distributed rate limit check via Upstash Redis REST API (serverless-safe).
 * Fails open gracefully if Upstash env vars are not configured.
 */
async function checkDistributedRateLimit(clientKey: string): Promise<{
  allowed: boolean;
  mode: "UPSTASH" | "UNCONFIGURED";
}> {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  if (!url || !token) {
    return { allowed: true, mode: "UNCONFIGURED" };
  }

  const maxReqs = getPositiveIntEnv("DEMO_RATE_LIMIT_MAX", 10);
  const windowSecs = getPositiveIntEnv("DEMO_RATE_LIMIT_WINDOW_SECONDS", 900);
  const redisKey = `rl:demo:${clientKey}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    const res = await fetch(`${url.replace(/\/+$/, "")}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, windowSecs, "NX"],
      ]),
    });
    clearTimeout(timeout);

    if (!res.ok) return { allowed: true, mode: "UPSTASH" };
    const results = await res.json();
    const count = Number(results?.[0]?.result ?? 0);
    return { allowed: !Number.isFinite(count) || count <= maxReqs, mode: "UPSTASH" };
  } catch {
    return { allowed: true, mode: "UPSTASH" };
  }
}

/**
 * Public POST endpoint: Submit a new demo, walkthrough, or contact request.
 * Never returns internal database errors, schema details, or keys to the browser.
 */
export async function POST(request: NextRequest) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ success: false, error: "Invalid request payload format." }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json({ success: false, error: "Invalid request payload." }, { status: 400 });
    }

    // 1. Anti-spam honeypot check (returns 200 silently without touching DB or rate limit)
    if (body.website || body.hp_field) {
      return NextResponse.json({ success: true, message: "Submission received" }, { status: 200 });
    }

    // 2. Distributed rate limiting (when UPSTASH_REDIS_REST_* configured)
    const clientIpHash = hashIdentifier(`${extractClientIp(request)}:${request.headers.get("user-agent") || ""}`);
    const rateLimit = await checkDistributedRateLimit(clientIpHash);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          code: "RATE_LIMITED",
          error: "Too many submissions received. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    // 3. Input validation & sanitization
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const company = typeof body.company === "string" && body.company.trim() ? body.company.trim() : "N/A";
    const phone = typeof body.phone === "string" && body.phone.trim() ? body.phone.trim() : null;
    const message = typeof body.message === "string" && body.message.trim() ? body.message.trim() : null;
    const source_page = typeof body.source_page === "string" && body.source_page.trim() ? body.source_page.trim().slice(0, 200) : "/";

    let request_type: RequestType = "DEMO";
    if (
      typeof body.request_type === "string" &&
      VALID_REQUEST_TYPES.includes(body.request_type.toUpperCase() as RequestType)
    ) {
      request_type = body.request_type.toUpperCase() as RequestType;
    }

    if (!name || name.length < 2) {
      return NextResponse.json({ success: false, error: "Full name is required (min 2 characters)" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: "Valid email address is required" }, { status: 400 });
    }

    if (request_type === "DEMO" || source_page === "/demo") {
      const emailDomain = email.split("@")[1] || "";
      if (BLOCKED_PERSONAL_EMAIL_DOMAINS.has(emailDomain)) {
        return NextResponse.json(
          { success: false, error: "Please provide a valid corporate email address (personal providers like Gmail, Yahoo, Outlook are not accepted)" },
          { status: 400 }
        );
      }

      const phoneTrimmed = phone ? phone.trim() : "";
      const phoneDigits = phoneTrimmed.replace(/\D/g, "");
      const phonePattern = /^\+?[0-9\s\-().]{7,25}$/;
      if (!phoneTrimmed || !phonePattern.test(phoneTrimmed) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        return NextResponse.json(
          { success: false, error: "A valid contact phone number (7-15 digits) is required" },
          { status: 400 }
        );
      }
    }

    if (name.length > 200 || email.length > 200 || company.length > 200) {
      return NextResponse.json({ success: false, error: "Input text exceeds maximum allowed length" }, { status: 400 });
    }

    if (message && message.length > 5000) {
      return NextResponse.json({ success: false, error: "Message exceeds maximum length of 5000 characters" }, { status: 400 });
    }

    // 4. Verify Supabase runtime configuration safely without exposing internals
    const diagnostics = getSupabaseDiagnostics();
    if (!diagnostics.isConfigured) {
      console.error("[Demo Requests API] Missing/placeholder Supabase config:", {
        hasUrl: diagnostics.hasUrl,
        isValidUrl: diagnostics.isValidUrl,
        isPlaceholder: diagnostics.isPlaceholder,
        hasAnonKey: diagnostics.hasAnonKey,
        hasServiceRoleKey: diagnostics.hasServiceRoleKey,
        host: diagnostics.host,
      });
      return NextResponse.json(
        {
          success: false,
          code: "SERVICE_UNAVAILABLE",
          error: "We could not record your request at the moment. Please try again shortly or email contact@omnigrc.co.",
        },
        { status: 503 }
      );
    }

    // 5. Server-side email duplicate suppression within configurable window (requires service role SELECT permission)
    const duplicateWindowMinutes = getPositiveIntEnv("DEMO_DUPLICATE_WINDOW_MINUTES", 15);
    if (diagnostics.hasServiceRoleKey) {
      try {
        const adminClient = getAdminDbClient();
        const cutoffIso = new Date(Date.now() - duplicateWindowMinutes * 60 * 1000).toISOString();
        const { data: existingRows, error: dupErr } = await adminClient
          .from("demo_requests")
          .select("id")
          .eq("email", email)
          .eq("request_type", request_type)
          .gte("created_at", cutoffIso)
          .limit(1);

        if (dupErr) {
          console.warn("[Demo Requests API] Duplicate lookup skipped:", { code: dupErr.code || null });
        } else if (existingRows && existingRows.length > 0) {
          return NextResponse.json(
            {
              success: false,
              code: "DUPLICATE_SUBMISSION",
              error: "A request with this work email was already received recently. Our team will reach out shortly.",
            },
            { status: 409 }
          );
        }
      } catch (dupCheckErr: any) {
        console.warn("[Demo Requests API] Duplicate lookup warning:", { message: dupCheckErr?.message || "unknown" });
      }
    }

    // 6. Extract & sanitize attribution: request body takes priority, fallback to cookie
    const rawCookie = request.cookies.get(ATTRIBUTION_COOKIE_NAME)?.value;
    const cookieAttribution = parseAttributionCookie(rawCookie);

    const attribution: Record<CampaignParamKey, string | null> = {
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_term: null,
      utm_content: null,
      gclid: null,
    };

    for (const key of CAMPAIGN_PARAM_KEYS) {
      const fromBody = sanitizeParam(body[key]);
      const fromCookie = cookieAttribution ? sanitizeParam(cookieAttribution[key]) : null;
      attribution[key] = fromBody || fromCookie || null;
    }

    // Resolve canonical campaign name strictly from known campaign tokens or landing-page context
    const resolvedCampaign =
      matchCampaignByToken(sanitizeParam(body.campaign_name)) ||
      matchCampaignByToken(sanitizeParam(body.campaign)) ||
      matchCampaignByToken(attribution.utm_campaign) ||
      resolveCampaign({
        cookieAttribution,
        sourcePage: source_page,
      });
    const campaignName = resolvedCampaign?.name || null;

    // Persist campaign context in the existing message column if not already included
    let persistedMessage = message;
    if (campaignName && (!persistedMessage || !persistedMessage.includes(`Campaign: ${campaignName}`))) {
      persistedMessage = persistedMessage ? `Campaign: ${campaignName} | ${persistedMessage}` : `Campaign: ${campaignName}`;
    }
    if (persistedMessage && persistedMessage.length > 5000) {
      persistedMessage = persistedMessage.slice(0, 5000);
    }

    // 7. Insert row using public server client (or service role if anon policy differs) without exposing raw DB errors
    const submissionId = randomUUID();
    const supabase = getDemoWriteClient();
    const { error } = await supabase
      .from("demo_requests")
      .insert([
        {
          id: submissionId,
          name,
          email,
          company: company || "N/A",
          phone,
          message: persistedMessage,
          request_type,
          source_page,
          status: "NEW",
          utm_source: attribution.utm_source,
          utm_medium: attribution.utm_medium,
          utm_campaign: attribution.utm_campaign,
          utm_term: attribution.utm_term,
          utm_content: attribution.utm_content,
          gclid: attribution.gclid,
        },
      ]);

    if (error) {
      console.error("[Demo Requests API] Database insert failure:", {
        code: error.code || null,
        message: error.message || null,
        host: diagnostics.host,
      });
      return NextResponse.json(
        {
          success: false,
          code: "SUBMISSION_FAILED",
          error: "Unable to process your submission right now. Please try again or email contact@omnigrc.co.",
        },
        { status: 500 }
      );
    }

    // 8. Dispatch optional non-blocking sales notification AFTER persistence succeeds
    const notifyResult = await dispatchLeadNotification({
      id: submissionId,
      request_type,
      source_page,
      company: company || "N/A",
      campaign_name: campaignName,
      utm_source: attribution.utm_source,
      utm_campaign: attribution.utm_campaign,
      gclid: attribution.gclid,
    });
    if (!notifyResult.sent && notifyResult.channel !== "NONE") {
      console.warn("[Demo Requests API] Lead saved cleanly; notification delivery skipped/failed:", notifyResult);
    }

    return NextResponse.json(
      {
        success: true,
        submissionId,
        message: "Request submitted successfully",
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("[Demo Requests API] Unexpected error:", { message: err?.message || "unknown" });
    return NextResponse.json(
      {
        success: false,
        code: "INTERNAL_ERROR",
        error: "Unable to process your submission right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

// Protected GET endpoint: List all demo requests (Admin authentication required)
export async function GET(request: NextRequest) {
  try {
    const isAdmin = await isAuthenticatedAdmin();
    if (!isAdmin) {
      return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status");
    const typeFilter = searchParams.get("type");

    const supabase = getAdminDbClient();
    let query = supabase.from("demo_requests").select("*").order("created_at", { ascending: false });

    if (statusFilter && statusFilter !== "ALL") {
      query = query.eq("status", statusFilter.toUpperCase());
    }

    if (typeFilter && typeFilter !== "ALL") {
      query = query.eq("request_type", typeFilter.toUpperCase());
    }

    const { data, error } = await query;

    if (error) {
      console.error("[Demo Requests API] Admin select error:", { code: error.code || null, message: error.message || null });
      return NextResponse.json({ success: false, error: "Database query failed." }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      count: data?.length || 0,
      requests: data || [],
    });
  } catch (err: any) {
    console.error("[Demo Requests API] Unexpected admin GET error:", { message: err?.message || "unknown" });
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
