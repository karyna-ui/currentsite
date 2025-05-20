"use client"

import useStoryblokStory from "@/hooks/useStoryblokStory"
import { useParams } from "next/navigation";
import { ArticleHeader } from "@/app/components/site/blog/article-header";
import { ArticleBody } from "@/app/components/site/blog/article-body";

export default function Article() {
  const params = useParams()

  const { story } = useStoryblokStory({
    slug: `blog/${params.slug}`,
    options: {
      resolve_links: 'url',
      resolve_relations: ['article.social_links']
    }
  })

  const { content } = story ?? {}

  console.log("CONTENT: ", content)

  if (!content) return null

  // let recircData = []
  // if (content.topic) {
  //   const { data } = await new StoryblokApi({
  //     draft: isDraftMode,
  //   }).get('cdn/stories', {
  //     starts_with: 'blog/',
  //     is_startpage: false,
  //     filter_query: {
  //       topic: {
  //         in: content.topic,
  //       },
  //     },
  //     sort_by: 'content.date:desc',
  //     excluding_ids: articleData.story.id,
  //   })
  //   recircData = data.stories
  // }

  return (
    <main>
      <ArticleHeader article={content}/>
      <ArticleBody article={content}/>
    </main>
  )
}