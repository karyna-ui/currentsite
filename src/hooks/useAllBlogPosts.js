import { getStoryblokApi } from "@storyblok/react";
import { useState, useEffect } from "react";

const PER_PAGE = 100

const fetchBlogPostsByPage = async (page) => {
  const storyblokApi = getStoryblokApi();

  const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === 'true'
  const version = isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published'

  const { data } = await storyblokApi.get('cdn/stories', {
    starts_with: 'blog/',
    is_startpage: false,
    page,
    per_page: PER_PAGE,
    version
  })
  return data.stories
}

export default function useAllBlogPosts(page = 1) {
  const [stories, setStories] = useState([])

  useEffect(() => {
    const fn = async () => {
      const stories = await fetchBlogPostsByPage(page)
      if (stories.length < PER_PAGE) {
        setStories(stories)
        return
      }
  
      const moreStories = await fetchAllBlogPosts(page + 1)
      setStories([...stories, ...moreStories])
    }

    fn()
  }, [])

  return stories
}
