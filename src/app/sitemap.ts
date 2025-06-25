import {
  StaticRoute,
  StoryblokBlogPost,
  buildSitemapUrl,
  isValidBlogPost,
} from "@/types/sitemap";
import { getAllBlogPosts } from "@/utils/getAllBlogPosts";
import { getBaseUrl } from "@/utils/metadataBase";
import { MetadataRoute } from "next";

export const revalidate = 86400; // 24 hours ISR (Incremental Static Regeneration)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();

  // Static routes with priorities (no changeFrequency - Google ignores it)
  const staticRoutes: StaticRoute[] = [
    { url: "/", priority: 1.0 },
    { url: "/about", priority: 0.8 },
    { url: "/inference", priority: 0.8 },
    { url: "/marketplace", priority: 0.8 },
    { url: "/blog", priority: 0.7 },
    { url: "/privacy", priority: 0.5 },
    { url: "/privacy/faq", priority: 0.5 },
    { url: "/terms", priority: 0.5 },
  ];

  try {
    const allBlogPosts = await getAllBlogPosts();

    const validBlogPosts = allBlogPosts.filter(
      isValidBlogPost
    ) as StoryblokBlogPost[];

    const blogRoutes = validBlogPosts.map((post) => ({
      url: buildSitemapUrl(baseUrl, `/blog/${post.slug}`),
      ...(post.published_at || post.created_at
        ? {
            lastModified: new Date(post.published_at || post.created_at),
          }
        : {}),
      priority: 0.6,
    }));

    return [
      ...staticRoutes.map((route) => ({
        url: buildSitemapUrl(baseUrl, route.url),
        // Omit lastModified for static pages to avoid false change signals
        priority: route.priority,
      })),
      ...blogRoutes,
    ];
  } catch (error) {
    console.error("Error generating sitemap:", {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
      baseUrl,
    });
    return staticRoutes.map((route) => ({
      url: buildSitemapUrl(baseUrl, route.url),
      priority: route.priority,
    }));
  }
}
