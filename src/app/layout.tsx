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
import { ThirdPartyScripts } from "./components/globals/third-party-scripts";
import { UTMInitializer } from "./components/globals/utm-initializer";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Hyperbolic — Open-Access GPU & AI Cloud | Inference API",
    template: "%s | Hyperbolic",
  },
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-light.ico", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.ico", media: "(prefers-color-scheme: dark)" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: "Hyperbolic",
    url: "/",
    title: "Hyperbolic — Open-Access GPU & AI Cloud",
    description:
      "Rent on-demand H100 & H200 GPUs, reserve dedicated clusters, and run open-source models on an OpenAI-compatible inference API.",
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
    title: "Hyperbolic — Open-Access GPU & AI Cloud",
    description:
      "On-demand H100 & H200 GPUs, reserved clusters, and an OpenAI-compatible inference API for open-source models.",
    images: ["/open-graph.png"],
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
          </PostHogProvider>
        </body>
      </html>
    </ThemeProvider>
  );
}
