"use client"
import { getStoryblokApi } from "@storyblok/react";
import { useEffect, useState } from "react";
import useStoryblokStory from "@/hooks/useStoryblokStory"
import { useParams } from "next/navigation";
import { ArticleHeader } from "@/app/components/site/blog/article-header";
import { ArticleBody } from "@/app/components/site/blog/article-body";

const getRecircData = async (currentId: string, topic: string) => {
  const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === 'true'
  const version = isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published'
  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get('cdn/stories', {
    starts_with: 'blog/',
    version,
    is_startpage: false,
    filter_query: {
      topic: {
        in: topic,
      },
    },
    sort_by: 'content.date:desc',
    excluding_ids: currentId,
  })

  return data.stories
}

export default function Article() {
  const params = useParams()
  const [recircData, setRecircData] = useState([])

  const { story } = useStoryblokStory({
    slug: `blog/${params.slug}`,
    options: {
      resolve_links: 'url',
      resolve_relations: ['article.social_links']
    }
  })

  const { content } = story ?? {}

  useEffect(() => {
    if (content?.topic) {
      getRecircData(story.id, content.topic)
        .then(res => {
          setRecircData(res)
        })
    }
  }, [content])

  if (!content) return null

  return (
    <main>
      <ArticleHeader article={content}/>
      <ArticleBody article={content} recircData={recircData}/>
    </main>
  )
}