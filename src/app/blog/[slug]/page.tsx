/* eslint-disable @typescript-eslint/no-explicit-any */
import { ArticleBody } from "@/app/components/site/blog/article-body";
import { ArticleHeader } from "@/app/components/site/blog/article-header";
import { Recirc } from "@/app/components/site/blog/recirc";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { initStoryblok } from "@/utils/initStoryblok";
import { getStoryblokApi } from "@storyblok/react";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { StoryblokContextProvider } from "@/libs/storyblok/context";

initStoryblok();
const recircCache = new Map<string, any[]>();

const getRecircData = async (currentId: string, topic?: string) => {
  if (!topic) return [];

  const cacheKey = `${topic}-${currentId}`;
  if (recircCache.has(cacheKey)) {
    return recircCache.get(cacheKey)!;
  }

  const { isEnabled } = await draftMode()
  const isForceDraft = process.env.FORCE_STORYBLOK_DRAFT === 'true';
  const version = isEnabled || isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published';

  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get("cdn/stories", {
    starts_with: "blog/",
    version,
    is_startpage: false,
    filter_query: {
      topic: { in: topic },
    },
    sort_by: "content.date:desc",
    excluding_ids: currentId,
  });

  const stories = data?.stories ?? [];
  recircCache.set(cacheKey, stories);
  return stories;
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const story = await getStoryblokStory({
    slug: `blog/${slug}`,
    options: {
      resolve_links: "url",
      resolve_relations: ["article.social_links"],
    },
  });

  const { content } = story ?? {};

  const title = content?.title || "Blog Post";
  const description = content?.subtitle || content?.seo?.[0]?.description || title;
  const imageUrl = content?.seo?.[0]?.og_image?.filename;

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://hyperbolic.ai/blog/${slug}`,
      type: "article",
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: content.title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

export default async function Article({ params }: PageProps) {
  const { slug } = await params;

  const story = await getStoryblokStory({
    slug: `blog/${slug}`,
    options: {
      resolve_links: "url",
      resolve_relations: ["article.social_links"],
    },
  });

  const { content } = story ?? {};
  let recircData;

  if (content?.topic) {
    recircData = await getRecircData(story.id, content.topic);
  }

  if (!content) return null;

  return (
      <main key={slug}>
        <StoryblokContextProvider blok={content} options={{}}>
          <ArticleHeader/>
          <ArticleBody/>
        </StoryblokContextProvider>
        <Recirc items={recircData} />
      </main>
  );
}
