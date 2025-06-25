/**
 * Gets the base URL as a string
 * @returns Base URL string
 */
export function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "https://hyperbolic.ai";
}

/**
 * Gets the metadata base URL for Next.js metadata configuration
 * @returns URL object for metadataBase
 */
export function getMetadataBase(): URL {
  return new URL(getBaseUrl());
}