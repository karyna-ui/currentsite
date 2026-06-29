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
import { CookieConsent } from "./components/globals/cookie-consent";
import { ThirdPartyScripts } from "./components/globals/third-party-scripts";
import { UTMInitializer } from "./components/globals/utm-initializer";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "Hyperbolic – The Open-Access AI Cloud",
  description:
    "Access open-source inference and compute at a fraction of the cost. Build with us.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-light.ico", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.ico", media: "(prefers-color-scheme: dark)" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    images: [
      {
        url: "/open-graph.png",
        width: 1200,
        height: 630,
        alt: "Hyperbolic – The Open-Access AI Cloud",
      },
    ],
  },
  // adds canonical tag for SEO
  alternates: {
    canonical: "./",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider>
      <html lang="en" data-theme="dark">
        <head>
          <script
            id="Cookiebot"
            src="https://consent.cookiebot.com/uc.js"
            data-cbid="f21be3e5-e750-4f45-a7b8-f7ef268c17dd"
            data-blockingmode="auto"
            async
          />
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
