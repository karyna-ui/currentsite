import { AllArticles } from "@/app/components/blog/all-articles";
import { fetchAllBlogPosts } from "@/libs/blog";
import { createSEO } from "@/libs/seo";
import { storyblokEditable } from "@storyblok/js";
import cn from "clsx";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { StoryblokApi } from "../../hooks/storyblok";
import { StoryblokContextProvider } from "../../hooks/storyblok/context";
// import { ArticleBlock } from './(components)/article-block'
import s from "./page.module.scss";

export default async function Blog() {
  const { isEnabled: draftModeEnabled } = await draftMode();
  const isDraftMode =
    draftModeEnabled || process.env.NODE_ENV === "development";

  const { data } = await new StoryblokApi({
    draft: isDraftMode,
  })
    .get("cdn/stories/blog", {
      resolve_links: "url",
      resolve_relations: ["blog-index.featured_articles"],
    })
    .catch(() => {
      notFound();
    });

  const articles = await fetchAllBlogPosts();

  const content = data?.story?.content;

  if (!content || !articles) return;

  return (
    <main>
      <StoryblokContextProvider story={data.story} options={{}}>
        <div className={cn(s.blog, "layout-block")}>
          <h1 className="h1" {...storyblokEditable(content)}>
            {content.blog_name}
          </h1>

          <div className={cn(s.featured, "layout-grid-inner")}>
            {/* {content.featured_articles?.map((article, i) => (
              <ArticleBlock
                blok={article}
                size={i === 0 ? 2 : 1}
                key={article.uuid}
              />
            ))} */}
          </div>

          <AllArticles articles={articles} prefooter={content.prefooter} />
        </div>
      </StoryblokContextProvider>
    </main>
  );
}

export async function generateMetadata() {
  const { isEnabled: draftModeEnabled } = await draftMode();
  const isDraftMode =
    draftModeEnabled || process.env.NODE_ENV === "development";

  const { data: configData } = await new StoryblokApi({
    draft: isDraftMode,
  }).get("cdn/stories/config");
  const { data } = await new StoryblokApi({
    draft: isDraftMode,
  }).get("cdn/stories/blog");

  const configSEO = configData?.story?.content?.seo;
  const SEO = data?.story?.content?.seo;
  return createSEO(SEO, configSEO);
}
