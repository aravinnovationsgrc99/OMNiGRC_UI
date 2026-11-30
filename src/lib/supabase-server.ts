import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { createClient as createStandardClient } from "@supabase/supabase-js";

/**
 * Custom fetch wrapper to support both legacy JWT keys and new Supabase keys (sb_publishable_, sb_secret_).
 * In @supabase/supabase-js@2.116.0, this.fetch omits { omitApiKeyAsBearer: true }, causing it to attach
 * "Authorization: Bearer sb_..." to PostgREST calls which PostgREST rejects with 401 "Invalid API key".
 * Stripping the invalid Bearer header allows Supabase's API Gateway to accept the apikey header cleanly.
 */
const safeSupabaseFetch: typeof fetch = async (input, init) => {
  if (init?.headers) {
    const headers = new Headers(init.headers);
    const authHeader = headers.get("Authorization");
    if (authHeader && authHeader.startsWith("Bearer sb_")) {
      headers.delete("Authorization");
      init = { ...init, headers };
    }
  }
  return fetch(input, init);
};

export function createSupabaseServerClient() {
  const cookieStore = cookies();
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const rawAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!rawUrl || !rawAnonKey) {
    // If environment variables are omitted during local static build steps, return placeholder client
    return createStandardClient(
      "https://omnigrc-blog-placeholder.supabase.co",
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2MDAwMDAwMDAsImV4cCI6MjAwMDAwMDAwMH0.placeholder"
    );
  }

  const url = rawUrl.replace(/\/+$/, "");

  return createServerClient(url, rawAnonKey, {
    global: {
      fetch: safeSupabaseFetch,
    },
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options });
        } catch {
          // Cookie set called from Server Component (ignored safely)
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: "", ...options });
        } catch {
          // Cookie remove called from Server Component (ignored safely)
        }
      }
    }
  });
}

/**
 * DOCUMENTED SERVICE ROLE CLIENT:
 * Strictly used in explicit admin seeding or administrative CLI commands where elevated access is required.
 * NEVER IMPORTED INTO CLIENT COMPONENTS OR BUNDLES.
 */
export function getSupabaseServiceRoleClient() {
  if (typeof window !== "undefined") {
    throw new Error("SECURITY_VIOLATION: SUPABASE_SERVICE_ROLE_KEY cannot be invoked in browser environments.");
  }
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!rawUrl || !serviceKey) {
    throw new Error("MISSING_SUPABASE_SERVICE_KEY: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set.");
  }

  const url = rawUrl.replace(/\/+$/, "");

  return createStandardClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
    global: {
      fetch: safeSupabaseFetch,
    },
  });
}

/**
 * Safe configuration inspection helper:
 * Returns status flags and sanitized host without leaking API keys, secrets, or tokens.
 */
export function getSupabaseDiagnostics() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim());
  const hasServiceRoleKey = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY?.trim());

  let host = "NONE";
  let isPlaceholder = false;
  let isValidUrl = false;

  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      host = parsed.host;
      isValidUrl = parsed.protocol === "https:" || parsed.protocol === "http:";
      isPlaceholder = host.includes("placeholder");
    } catch {
      host = "MALFORMED_URL";
    }
  }

  return {
    isConfigured: Boolean(rawUrl && (hasAnonKey || hasServiceRoleKey) && !isPlaceholder && isValidUrl),
    hasUrl: Boolean(rawUrl),
    isValidUrl,
    isPlaceholder,
    hasAnonKey,
    hasServiceRoleKey,
    host,
  };
}
