
import AllArticles from "@/app/components/site/blog/all-articles";
import Featured from "@/app/components/site/blog/featured";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { getAllBlogPosts } from "@/utils/getAllBlogPosts";
import "./style.scss";

export default async function Blog() {
  const story = await getStoryblokStory({
    slug: "blog",
    options: {
      resolve_links: "url",
      resolve_relations: ["blog-index.featured_articles"],
    },
  });

  const articles = await getAllBlogPosts();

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
