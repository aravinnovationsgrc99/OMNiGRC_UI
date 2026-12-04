"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

const DEFAULT_TAG_ID = "AW-18503231155";
const TAG_ID_REGEX = /^(AW|G|GT|GTM)-[A-Za-z0-9_-]+$/;

function getValidTagId(): string {
  const envId = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID?.trim();
  if (envId && TAG_ID_REGEX.test(envId)) {
    return envId;
  }
  return DEFAULT_TAG_ID;
}

export function GoogleTag() {
  const tagId = getValidTagId();
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname;
      return;
    }

    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("config", tagId, {
          page_path: pathname,
          page_location: window.location.href,
        });
      }
    }
  }, [pathname, tagId]);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = window.gtag || gtag;
            gtag('js', new Date());
            gtag('config', '${tagId}');
          `,
        }}
      />
      <Script
        id="google-gtag-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
        strategy="afterInteractive"
      />
    </>
  );
}
