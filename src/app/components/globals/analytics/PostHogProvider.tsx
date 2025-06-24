"use client";

import { usePathname, useSearchParams } from "next/navigation";
import posthog, { PostHogConfig } from "posthog-js";
import { PostHogProvider as PostHogProviderBase } from "posthog-js/react";
import { Suspense, useEffect } from "react";

// PostHog configuration
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST =
  process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

// Environment configuration
const isDevelopment = process.env.NODE_ENV === "development";

const POSTHOG_OPTIONS: Partial<PostHogConfig> = {
  api_host: POSTHOG_HOST,
  // Pageview tracking is now handled by the PostHogPageviewTracker component
  capture_pageview: false,
  capture_pageleave: true,
  disable_session_recording: true,
  person_profiles: "identified_only" as const,
  ui_host: "https://us.posthog.com",
  // Opt out of capturing in development unless explicitly enabled
  opt_out_capturing_by_default: isDevelopment,
};

/**
 * PostHogPageviewTracker component
 *
 * This component is wrapped in a Suspense boundary because the Next.js
 * `usePathname` and `useSearchParams` hooks are not compatible with SSR.
 * This ensures that the component only renders on the client side.
 *
 * It tracks pageviews whenever the pathname or search parameters change,
 * which is essential for single-page applications (SPAs).
 */
function PostHogPageviewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname) {
      let url = window.origin + pathname;
      if (searchParams && searchParams.toString()) {
        url += `?${searchParams.toString()}`;
      }
      posthog.capture("$pageview", {
        $current_url: url,
      });
    }
  }, [pathname, searchParams]);

  return null;
}

/**
 * Main PostHogProvider component
 *
 * This provider wraps the application and provides the PostHog client
 * to all child components. It also includes the pageview tracker.
 */
export const PostHogProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  useEffect(() => {
    // Initialize PostHog when component mounts
    if (typeof window !== "undefined" && POSTHOG_KEY) {
      posthog.init(POSTHOG_KEY, POSTHOG_OPTIONS);
    }
  }, []);

  return (
    <PostHogProviderBase client={posthog}>
      <Suspense>
        <PostHogPageviewTracker />
      </Suspense>
      {children}
    </PostHogProviderBase>
  );
};
