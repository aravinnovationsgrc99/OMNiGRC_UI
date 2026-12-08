"use client";

import { useEffect } from "react";
import { fireVerifiedDemoConversionOnce } from "@/lib/google-ads";

/**
 * Fires Google Ads conversion strictly once per verified form submission when
 * the corresponding conversion label is configured in environment variables.
 * Safe no-op on reloads, direct URL visits, or unconfigured environments.
 */
export function ThankYouConversionTracker() {
  useEffect(() => {
    fireVerifiedDemoConversionOnce();
  }, []);

  return null;
}
