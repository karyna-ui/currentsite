/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { useEffect, useState } from "react"
import { getStoryblokApi } from "@storyblok/react"

interface UseStoryblokStoryOptions {
  slug: string
  options?: object
}

interface StoryblokStoryResponse {
  story: {
    name: string
    content: any
    [key: string]: any
  }
  [key: string]: any
}

export default function useStoryblokStory({ slug, options = {} }: UseStoryblokStoryOptions) {
  const [story, setStory] = useState<StoryblokStoryResponse["data"] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    async function fetchStory() {
      try {
        setLoading(true)
        const storyblokApi = getStoryblokApi()
        const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
          version: "draft",
          ...options
        })
        setStory(data.story)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchStory()
    }
  }, [slug])

  return { story, loading, error }
}