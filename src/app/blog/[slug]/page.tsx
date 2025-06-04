import { getStoryblokApi } from "@storyblok/react";
import { ArticleHeader } from "@/app/components/site/blog/article-header";
import { ArticleBody } from "@/app/components/site/blog/article-body";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { initStoryblok } from "@/utils/initStoryblok";

const getRecircData = async (currentId: string, topic: string) => {
  const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === 'true'
  const version = isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published'
  initStoryblok()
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

interface PageProps {
  params: Promise<{ slug: string }>
}


export default async function Article({ params }: PageProps) {
  const { slug } = await params

  const story = await getStoryblokStory({
    slug: `blog/${slug}`,
    options: {
      resolve_links: 'url',
      resolve_relations: ['article.social_links']
    }
  })

  const { content } = story ?? {}
  let recircData
 
    if (content?.topic) {
      await getRecircData(story.id, content.topic)
        .then(res => {
          recircData = res
        })
    }
 

  if (!content) return null

  return (
    <main>
      <ArticleHeader article={content}/>
      <ArticleBody article={content} recircData={recircData}/>
    </main>
  )
}