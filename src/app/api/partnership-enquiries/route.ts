import { NextRequest, NextResponse } from "next/server";
import {
  createSupabaseServerClient,
  getSupabaseServiceRoleClient,
  getSupabaseDiagnostics,
} from "@/lib/supabase-server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import {
  ATTRIBUTION_COOKIE_NAME,
  parseAttributionCookie,
  sanitizeParam,
  CampaignParamKey,
  CAMPAIGN_PARAM_KEYS,
} from "@/lib/attribution";
import { PARTNERSHIP_TYPES } from "@/lib/partnership-enquiries";

// Free/personal email provider domains to block in favor of verified business domains
const BLOCKED_PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "yahoo.com",
  "ymail.com",
  "rocketmail.com",
  "yahoo.co.uk",
  "yahoo.co.in",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "aim.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "zoho.com",
  "zohomail.com",
  "mail.com",
  "gmx.com",
  "gmx.net",
  "yandex.com",
  "yandex.ru",
  "rediffmail.com",
  "tutanota.com",
  "tutamail.com",
  "fastmail.com",
  "hushmail.com",
  "inbox.com",
]);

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

/**
 * Categorize database failures safely without logging credentials or enquiry PII.
 */
function categorizeSupabaseError(
  error: any,
  diagnostics: ReturnType<typeof getSupabaseDiagnostics>
): { category: string; userMessage: string } {
  const msg = (error?.message || "").toLowerCase();
  const code = String(error?.code || "");

  if (!diagnostics.isConfigured) {
    if (!diagnostics.hasUrl) {
      return {
        category: "CONFIG_MISSING_URL",
        userMessage:
          "Database connection URL (NEXT_PUBLIC_SUPABASE_URL) is not configured in the server environment.",
      };
    }
    if (diagnostics.isPlaceholder) {
      return {
        category: "CONFIG_PLACEHOLDER",
        userMessage:
          "Database connection is using placeholder settings because valid Supabase credentials are not configured.",
      };
    }
    if (!diagnostics.isValidUrl) {
      return {
        category: "CONFIG_INVALID_URL",
        userMessage:
          "Database connection URL (NEXT_PUBLIC_SUPABASE_URL) is malformed.",
      };
    }
    return {
      category: "CONFIG_MISSING_KEY",
      userMessage:
        "Database credentials (NEXT_PUBLIC_SUPABASE_ANON_KEY or SUPABASE_SERVICE_ROLE_KEY) are missing in the server environment.",
    };
  }

  if (
    msg.includes("fetch failed") ||
    msg.includes("enotfound") ||
    msg.includes("econnrefused") ||
    msg.includes("etimedout") ||
    msg.includes("network")
  ) {
    return {
      category: "NETWORK_UNREACHABLE",
      userMessage: `Unable to establish network connection to database host [${diagnostics.host}]. Verify project URL, DNS, or network status.`,
    };
  }

  if (code === "42P01" || msg.includes("does not exist") || msg.includes("relation")) {
    return {
      category: "TABLE_NOT_FOUND",
      userMessage:
        "Table 'public.partnership_enquiries' does not exist in the connected database. Run 'supabase_partnership_enquiries_migration.sql'.",
    };
  }

  if (code === "42501" || msg.includes("row-level security") || msg.includes("permission denied")) {
    return {
      category: "PERMISSION_DENIED",
      userMessage:
        "Database insertion permission denied by Row-Level Security (RLS) policy.",
    };
  }

  if (code.startsWith("23")) {
    return {
      category: "CONSTRAINT_VIOLATION",
      userMessage:
        "Database schema constraint violation: " + (error?.message || "Invalid field value"),
    };
  }

  return {
    category: "DATABASE_ERROR",
    userMessage: error?.message || "Database persistence operation failed.",
  };
}

export async function POST(request: NextRequest) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON request payload" },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload" },
        { status: 400 }
      );
    }

    // 1. Anti-spam honeypot defense (silent discard without database check or insertion)
    const honeypot = body.hp_field || body.hpField || body.website_hp || body.website;
    if (honeypot && typeof honeypot === "string" && honeypot.trim() !== "") {
      return NextResponse.json(
        {
          success: true,
          message: "Partnership enquiry submitted successfully.",
          discarded: true,
        },
        { status: 200 }
      );
    }

    const fullName = sanitizeParam(body.full_name, 200);
    const businessEmail = sanitizeParam(body.business_email, 200)?.toLowerCase();
    const companyName = sanitizeParam(body.company_name, 200);
    const jobTitle = sanitizeParam(body.job_title, 200);
    const country = sanitizeParam(body.country, 100);
    const partnershipType = sanitizeParam(body.partnership_type, 100);
    const companyWebsite = sanitizeParam(body.company_website, 300);
    const customerBase = sanitizeParam(body.customer_base, 50);
    const partnershipInterest = sanitizeParam(body.partnership_interest, 3000);
    const additionalMessage = sanitizeParam(body.additional_message, 3000);

    // 2. Required field & format validation
    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { success: false, error: "Full Name is required (min 2 characters)" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!businessEmail || !emailRegex.test(businessEmail)) {
      return NextResponse.json(
        { success: false, error: "A valid business email address is required" },
        { status: 400 }
      );
    }

    const emailDomain = businessEmail.split("@")[1] || "";
    if (BLOCKED_PERSONAL_EMAIL_DOMAINS.has(emailDomain)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide a valid corporate/business email address (personal providers like Gmail, Yahoo, and Outlook are not accepted).",
        },
        { status: 400 }
      );
    }

    if (!companyName) {
      return NextResponse.json(
        { success: false, error: "Company or Organization Name is required" },
        { status: 400 }
      );
    }

    if (!jobTitle) {
      return NextResponse.json(
        { success: false, error: "Job Title or Designation is required" },
        { status: 400 }
      );
    }

    if (!country) {
      return NextResponse.json(
        { success: false, error: "Country is required" },
        { status: 400 }
      );
    }

    if (!partnershipType) {
      return NextResponse.json(
        { success: false, error: "Please select a Partnership Type" },
        { status: 400 }
      );
    }

    if (!PARTNERSHIP_TYPES.includes(partnershipType as any)) {
      return NextResponse.json(
        {
          success: false,
          error: `Please select a valid Partnership Type (${PARTNERSHIP_TYPES.join(", ")})`,
        },
        { status: 400 }
      );
    }

    // 3. Campaign & Google Ads Attribution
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

    // 4. Supabase Diagnostics & Connection Verification
    const diagnostics = getSupabaseDiagnostics();

    if (!diagnostics.isConfigured) {
      const diag = categorizeSupabaseError(null, diagnostics);
      console.error("[Partnership Enquiries Diagnostic] Incomplete database configuration:", {
        category: diag.category,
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
          error: "Failed to persist partnership enquiry to database: " + diag.userMessage,
          category: diag.category,
        },
        { status: 500 }
      );
    }

    // 5. Persist to Supabase (uses service role client if configured, otherwise fallback to server client)
    const supabase = getAdminDbClient();
    const insertPayload = {
      full_name: fullName,
      business_email: businessEmail,
      company_name: companyName,
      job_title: jobTitle,
      country,
      partnership_type: partnershipType,
      company_website: companyWebsite || null,
      customer_base: customerBase || null,
      partnership_interest: partnershipInterest || null,
      additional_message: additionalMessage || null,
      status: "NEW",
      utm_source: attribution.utm_source,
      utm_medium: attribution.utm_medium,
      utm_campaign: attribution.utm_campaign,
      utm_term: attribution.utm_term,
      utm_content: attribution.utm_content,
      gclid: attribution.gclid,
    };

    const { error } = await supabase
      .from("partnership_enquiries")
      .insert([insertPayload]);

    if (error) {
      const diag = categorizeSupabaseError(error, diagnostics);
      console.error("[Partnership Enquiries Diagnostic] Database insertion failure:", {
        category: diag.category,
        code: error.code || null,
        message: error.message || null,
        host: diagnostics.host,
        hasServiceRoleKey: diagnostics.hasServiceRoleKey,
        hasAnonKey: diagnostics.hasAnonKey,
      });

      return NextResponse.json(
        {
          success: false,
          error: "Failed to persist partnership enquiry to database: " + diag.userMessage,
          category: diag.category,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Partnership enquiry submitted successfully.",
        persisted: true,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("API POST /api/partnership-enquiries error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Internal server error" },
      { status: 500 }
    );
  }
}

// Protected GET endpoint for Admin Dashboard
export async function GET(request: NextRequest) {
  try {
    const isAdmin = await isAuthenticatedAdmin();
    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: "Unauthorized administrative access" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const statusFilter = searchParams.get("status");
    const typeFilter = searchParams.get("type");

    const supabase = getAdminDbClient();
    let query = supabase
      .from("partnership_enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (statusFilter && statusFilter !== "ALL") {
      query = query.eq("status", statusFilter.toUpperCase());
    }

    if (typeFilter && typeFilter !== "ALL") {
      query = query.eq("partnership_type", typeFilter);
    }

    const { data, error } = await query;
    if (error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Internal server error" },
      { status: 500 }
    );
  }
}
