import { fetchAllBlogPosts } from "@/libs/blog";
import { createSEO } from "@/libs/seo";
import cn from "clsx";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { StoryblokApi } from "../../../hooks/storyblok";
import { StoryblokContextProvider } from "../../../hooks/storyblok/context";
// import { ArticleBody } from './(components)/article-body'
import { ArticleHeader } from "@/app/components/blog/article-header";
import { Wrapper } from "@/app/components/globals/wrapper";
import s from "./page.module.scss";

export const dynamicParams = true;

// export const dynamicParams = process.env.NEXT_BLOG_DYNAMIC === 'true' || false

export async function generateStaticParams() {
  const stories = await fetchAllBlogPosts();

  return stories.map((story) => ({
    slug: story.slug,
  }));
}

export default async function Article({ params }) {
  const { isEnabled: draftModeEnabled } = await draftMode();
  const isDraftMode =
    draftModeEnabled || process.env.NODE_ENV === "development";

  const { slug } = await params;

  const { data: articleData } = await new StoryblokApi({
    draft: isDraftMode,
  })
    .get(`cdn/stories/blog/${slug}`, {
      resolve_links: "url",
      resolve_relations: ["article.social_links"],
    })
    .catch(() => {
      notFound();
    });

  const content = articleData?.story?.content;

  if (!content) return;

  let recircData = [];
  if (content.topic) {
    const { data } = await new StoryblokApi({
      draft: isDraftMode,
    }).get("cdn/stories", {
      starts_with: "blog/",
      is_startpage: false,
      filter_query: {
        topic: {
          in: content.topic,
        },
      },
      sort_by: "content.date:desc",
      excluding_ids: articleData.story.id,
    });
    recircData = data.stories;
  }

  return (
    <Wrapper>
      <StoryblokContextProvider story={articleData.story} options={{}}>
        <div className={cn(s.article, "layout-block")}>
          <ArticleHeader article={content} />
          {/* <ArticleBody article={content} recircData={recircData} /> */}
        </div>
      </StoryblokContextProvider>
    </Wrapper>
  );
}

export async function generateMetadata({ params }) {
  const { isEnabled: draftModeEnabled } = await draftMode();
  const isDraftMode =
    draftModeEnabled || process.env.NODE_ENV === "development";

  const { slug } = await params;

  const { data: configData } = await new StoryblokApi({
    draft: isDraftMode,
  }).get("cdn/stories/config");
  const { data } = await new StoryblokApi({
    draft: isDraftMode,
  }).get(`cdn/stories/blog/${slug}`);

  const configSEO = configData?.story?.content?.seo;
  const SEO = data?.story?.content?.seo;
  return createSEO(SEO, configSEO);
}
