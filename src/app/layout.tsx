import { geist, kh, mono } from "@/app/fonts";
import GSAP from "@/libs/gsap";
import "@/styles/globals.scss";
import type { Metadata } from "next";

import { ThemeProvider } from "@/hooks/ThemeProvider";
import { PostHogProvider } from "./components/globals/analytics";
import { Wrapper } from "./components/globals/wrapper";

import { GoogleTagManager } from "@next/third-parties/google";
import { Footer } from "./components/site/[layout]/footer";
import { Header } from "./components/site/[layout]/header";
import { ThreeWrapper } from "./components/three/wrapper";

import { GTM_ID } from "@/libs/analytics";
import { getMetadataBase } from "@/utils/metadataBase";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { CookieConsent } from "./components/globals/cookie-consent";
import { ThirdPartyScripts } from "./components/globals/third-party-scripts";
import { UTMInitializer } from "./components/globals/utm-initializer";

// Site-wide SEO defaults — used as fallbacks when the Storyblok `config-new`
// global story doesn't provide a value, so metadata never breaks if the CMS
// is unreachable or a field is left empty.
const SEO_DEFAULTS = {
  title: "Hyperbolic — Open-Access GPU & AI Cloud | Inference API",
  template: "%s | Hyperbolic",
  description:
    "Hyperbolic is the Open-Access AI Cloud. Rent on-demand H100 & H200 GPUs, reserve dedicated clusters, and run open-source models on an OpenAI-compatible inference API.",
  keywords: [
    "GPU cloud",
    "AI cloud",
    "rent H100",
    "H100 cloud",
    "H200 GPU",
    "on-demand GPUs",
    "AI inference API",
    "serverless inference",
    "open-source LLM API",
    "Hyperbolic",
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  let seo: Record<string, string | undefined> = {};
  try {
    const config = await getStoryblokStory({ slug: "config-new" });
    seo = (config?.content ?? {}) as Record<string, string | undefined>;
  } catch {
    // Storyblok unavailable — fall through to defaults.
  }

  const title = seo.seo_title || SEO_DEFAULTS.title;
  const template = seo.seo_title_template || SEO_DEFAULTS.template;
  const description = seo.seo_description || SEO_DEFAULTS.description;
  const keywords = seo.seo_keywords
    ? seo.seo_keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : SEO_DEFAULTS.keywords;

  return {
    metadataBase: getMetadataBase(),
    title: { default: title, template },
    description,
    keywords,
    // The purple mark reads on light and dark browser chrome alike, so one
    // set replaces the old light/dark pair. New filenames bust browser
    // favicon caches; /favicon.ico (requested by default) is the same icon.
    icons: {
      icon: [
        { url: "/favicon-2026.ico", sizes: "16x16 32x32 48x48" },
        { url: "/icon-2026.png", type: "image/png", sizes: "192x192" },
      ],
      shortcut: "/favicon-2026.ico",
      apple: { url: "/apple-touch-icon-2026.png", sizes: "180x180" },
    },
    openGraph: {
      type: "website",
      siteName: "Hyperbolic",
      url: "/",
      title,
      description,
      images: [
        {
          url: "/open-graph.png",
          width: 1200,
          height: 630,
          alt: "Hyperbolic — The Open-Access AI Cloud",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/open-graph.png"],
    },
    // adds canonical tag for SEO
    alternates: {
      canonical: "./",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider>
      <html lang="en" data-theme="dark">
        <head>
          {/* Not in local dev: its auto-blocking replays Next's inline
              bootstrap scripts out of order on slow dev builds ("missing
              bootstrap script"), which surfaces as "500 Connection closed". */}
          {process.env.NODE_ENV !== "development" && (
            <script
              id="Cookiebot"
              src="https://consent.cookiebot.com/uc.js"
              data-cbid="f21be3e5-e750-4f45-a7b8-f7ef268c17dd"
              data-blockingmode="auto"
              async
            />
          )}
        </head>
        <GoogleTagManager gtmId={GTM_ID} />
        <GSAP scrollTrigger={true} />
        <body
          className={`antialiased ${geist.variable} ${kh.variable} ${mono.variable}`}
        >
          <PostHogProvider>
            <UTMInitializer />
            <ThreeWrapper />
            <Header />
            <Wrapper>{children}</Wrapper>
            <Footer />
            <ThirdPartyScripts />
            <CookieConsent />
          </PostHogProvider>
        </body>
      </html>
    </ThemeProvider>
  );
}
