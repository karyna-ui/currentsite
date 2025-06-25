import { NextResponse } from "next/server";
import { getBaseUrl } from "@/utils/metadataBase";

export async function GET() {
  const baseUrl = getBaseUrl();

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml`;

  return new NextResponse(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
}
