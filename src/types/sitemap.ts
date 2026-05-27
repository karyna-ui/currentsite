import { Blok } from "@/libs/types/const";

export interface SitemapRoute {
  url: string;
  priority: number;
  lastModified?: Date;
}

export interface StoryblokBlogPost extends Blok {
  slug: string;
  published_at?: string;
  created_at: string;
  updated_at?: string;
  name: string;
  full_slug: string;
}

export interface StaticRoute {
  url: string;
  priority: number;
}

// Runtime type guard for blog posts
export function isValidBlogPost(post: unknown): post is StoryblokBlogPost {
  return (
    typeof post === "object" &&
    post !== null &&
    "slug" in post &&
    typeof post.slug === "string" &&
    post.slug.length > 0
  );
}

// URL utility functions
export function sanitizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, ""); // Remove trailing slashes
}

export function buildSitemapUrl(baseUrl: string, path: string): string {
  const cleanBase = sanitizeBaseUrl(baseUrl);
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}
