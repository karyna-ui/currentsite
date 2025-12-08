"use client";

import { useEffect, useCallback } from "react";

const UTM_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const UTM_STORAGE_KEY = "hyperbolic_utm_params";

type UTMParams = Partial<Record<(typeof UTM_PARAMS)[number], string>>;

function getStoredUTMs(): UTMParams {
  if (typeof window === "undefined") return {};

  try {
    const stored = sessionStorage.getItem(UTM_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function storeUTMs(params: UTMParams): void {
  if (typeof window === "undefined") return;

  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(params));
  } catch {
    // Session storage not available
  }
}

export function appendUTMsToUrl(href: string): string {
  const utms = getStoredUTMs();
  if (Object.keys(utms).length === 0) return href;

  try {
    const url = new URL(href, window.location.origin);

    for (const [key, value] of Object.entries(utms)) {
      if (value && !url.searchParams.has(key)) {
        url.searchParams.set(key, value);
      }
    }

    // Return full URL for absolute links, pathname + search for relative
    if (href.startsWith("http")) {
      return url.toString();
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return href;
  }
}

export function useUTMParams(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const urlParams = new URLSearchParams(window.location.search);
    const currentUTMs: UTMParams = {};

    for (const param of UTM_PARAMS) {
      const value = urlParams.get(param);
      if (value) {
        currentUTMs[param] = value;
      }
    }

    // Only store if we found UTM params in the URL
    if (Object.keys(currentUTMs).length > 0) {
      storeUTMs(currentUTMs);
    }
  }, []);
}

export function useAppendUTMs(): (href: string) => string {
  return useCallback((href: string) => appendUTMsToUrl(href), []);
}
