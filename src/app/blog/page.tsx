"use client";

import AllArticles from "@/app/components/site/blog/all-articles";
import Featured from "@/app/components/site/blog/featured";
import useAllBlogPosts from "@/hooks/useAllBlogPosts";
import useStoryblokStory from "@/hooks/useStoryblokStory";

export default function Blog() {
  const { story } = useStoryblokStory({
    slug: "blog",
    options: {
      resolve_links: "url",
      resolve_relations: ["blog-index.featured_articles"],
    },
  });

  const articles = useAllBlogPosts();

  //console.log("STORY: ", articles)

  return (
    <main className="page-blog-index">
      <Featured
        title={story?.content?.blog_name}
        articles={story?.content?.featured_articles}
      />
      <AllArticles articles={articles} />
    </main>
  );
}
