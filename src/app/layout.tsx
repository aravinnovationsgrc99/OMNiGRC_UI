import type { Metadata, Viewport } from "next";
import {
  Inter,
  IBM_Plex_Mono,
  Noto_Sans_Arabic,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { GoogleTag } from "@/components/analytics/GoogleTag";
import { LanguageProvider } from "@/i18n/context";
import { DomI18nSync } from "@/components/i18n/DomI18nSync";
import { loadPhraseDictionary, resolveServerLocale } from "@/i18n/server";
import { CORE_DICTIONARIES } from "@/i18n/core";
import { getLocaleConfig } from "@/i18n/config";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-arabic",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await resolveServerLocale();
  const dict = CORE_DICTIONARIES[locale] ?? CORE_DICTIONARIES.en;
  const ogLocale = getLocaleConfig(locale).ogLocale;

  return {
    metadataBase: new URL("https://omnigrc.co"),
    title: {
      default: dict.seo.defaultTitle,
      template: "%s | OMNiGRC",
    },
    description: dict.seo.defaultDescription,
    icons: {
      icon: [
        { url: "/icon.png", type: "image/png" },
        { url: "/favicon.ico" },
      ],
      shortcut: "/icon.png",
      apple: "/apple-icon.png",
    },
    openGraph: {
      title: dict.seo.defaultTitle,
      description: dict.seo.defaultDescription,
      url: "https://omnigrc.co",
      siteName: "OMNiGRC",
      images: [
        {
          url: "/omnigrc-aurora-og.png",
          width: 1200,
          height: 630,
          alt: dict.seo.defaultTitle,
        },
      ],
      locale: ogLocale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: dict.seo.defaultTitle,
      description: dict.seo.defaultDescription,
      images: ["/omnigrc-aurora-og.png"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, dir } = await resolveServerLocale();
  const phrasebook = await loadPhraseDictionary(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${inter.variable} ${ibmMono.variable} ${notoArabic.variable} ${notoDevanagari.variable} overflow-x-hidden w-full max-w-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('omnigrc-theme');
                  if (saved === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-[#F15E1C]/20 selection:text-navy-900 dark:selection:bg-teal/30 dark:selection:text-white bg-[#FFF7EF] text-navy-900 dark:bg-[#0A111F] dark:text-slate-100 min-h-screen font-sans transition-colors duration-200 overflow-x-hidden w-full max-w-full relative"
      >
        <ThemeProvider>
          <LanguageProvider initialLocale={locale} initialPhrasebook={phrasebook}>
            <DomI18nSync />
            <GoogleTag />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
