"use client"

import useStoryblokStory from "@/hooks/useStoryblokStory";
import Featured from '@/app/components/site/blog/featured'

export default function Blog() {

  const { story } = useStoryblokStory({
    slug: "blog",
    options: {
      resolve_links: "url",
      resolve_relations: ["blog-index.featured_articles"]
    }
  });

  console.log("STORY: ", story)

  return (
    <main className="page-blog-index">
      <Featured
        title={story?.content?.blog_name}
        articles={story?.content?.featured_articles}
      />
    </main>
  )
}