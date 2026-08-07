/* eslint-disable @typescript-eslint/no-explicit-any */
import { ArticleBody } from "@/app/components/site/blog/article-body";
import { ArticleHeader } from "@/app/components/site/blog/article-header";
import { Recirc } from "@/app/components/site/blog/recirc";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { initStoryblok } from "@/utils/initStoryblok";
import { getBaseUrl } from "@/utils/metadataBase";
import { extractNodeText } from "@/utils/toc";
import { getStoryblokApi } from "@storyblok/react";
import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { StoryblokContextProvider } from "@/libs/storyblok/context";

const SITE_URL = getBaseUrl();

// Storyblok dates come as "YYYY-MM-DD HH:mm"
const toIsoDate = (value?: string | null): string | undefined => {
  if (!value) return undefined;
  const date = new Date(value.includes("T") ? value : value.replace(" ", "T"));
  return isNaN(date.getTime()) ? undefined : date.toISOString();
};

const getArticleSeo = (story: any, slug: string) => {
  const content = story?.content ?? {};
  const seoBlok = content.seo?.[0];

  // Description: subtitle → SEO block → first paragraph of the body
  let description = content.subtitle || seoBlok?.description;
  if (!description) {
    const firstContentBlock = (content.body || []).find(
      (b: any) => b.component === "content-block"
    );
    const firstParagraph = firstContentBlock?.content?.content?.find(
      (node: any) => node.type === "paragraph"
    );
    const excerpt = firstParagraph ? extractNodeText(firstParagraph).trim() : "";
    if (excerpt) {
      description =
        excerpt.length > 160 ? `${excerpt.slice(0, 157).trimEnd()}...` : excerpt;
    }
  }

  return {
    url: `${SITE_URL}/blog/${slug}`,
    title: content.title || "Blog Post",
    description: description || content.title || "Blog Post",
    imageUrl:
      seoBlok?.og_image?.filename ||
      content.thumbnail?.[0]?.image?.filename ||
      undefined,
    publishedTime:
      story?.first_published_at ||
      toIsoDate(content.date) ||
      story?.created_at ||
      undefined,
    modifiedTime: story?.published_at || story?.updated_at || undefined,
    author: content.author || "Hyperbolic",
    faqs: (content.body || [])
      .filter((b: any) => b.component === "faq-items")
      .filter((b: any) => b.question && b.answer),
  };
};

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

  const { url, title, description, imageUrl, publishedTime, modifiedTime, author } =
    getArticleSeo(story, slug);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime,
      modifiedTime,
      authors: [author],
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: title,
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

  const seo = getArticleSeo(story, slug);

  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Hyperbolic",
    url: SITE_URL,
    logo: `${SITE_URL}/open-graph.png`,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "BlogPosting",
        "@id": `${seo.url}/#article`,
        mainEntityOfPage: seo.url,
        headline: seo.title,
        description: seo.description,
        ...(seo.imageUrl ? { image: seo.imageUrl } : {}),
        ...(seo.publishedTime ? { datePublished: seo.publishedTime } : {}),
        ...(seo.modifiedTime ? { dateModified: seo.modifiedTime } : {}),
        author:
          seo.author === "Hyperbolic"
            ? { "@id": `${SITE_URL}/#organization` }
            : { "@type": "Person", name: seo.author },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${seo.url}/#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: seo.title },
        ],
      },
      ...(seo.faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${seo.url}/#faq`,
              mainEntity: seo.faqs.map((faq: any) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: String(faq.answer).replace(/\s*\n+\s*/g, " ").trim(),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
      <main key={slug}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <StoryblokContextProvider blok={content} options={{}}>
          <ArticleHeader/>
          <ArticleBody/>
        </StoryblokContextProvider>
        <Recirc items={recircData} />
      </main>
  );
}
