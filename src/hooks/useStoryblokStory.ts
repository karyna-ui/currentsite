/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { getStoryblokApi } from "@storyblok/react";
import { useEffect, useState } from "react";
import { useLoader } from "./useLoader";

interface UseStoryblokStoryOptions {
  slug: string;
  options?: object;
}

interface StoryblokStoryResponse {
  story: {
    name: string;
    content: any;
    [key: string]: any;
  };
  [key: string]: any;
}

const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === "true";
const version =
  isForceDraft || process.env.NODE_ENV !== "production" ? "draft" : "published";

export default function useStoryblokStory({
  slug,
  options = {},
}: UseStoryblokStoryOptions) {
  const { stopLoading } = useLoader();
  const [story, setStory] = useState<StoryblokStoryResponse["data"] | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);

    async function fetchStory() {
      try {
        setLoading(true);
        const storyblokApi = getStoryblokApi();
        const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
          version,
          ...options,
        });
        setStory(data.story);
      } catch (err) {
        setError(err as Error);
      } finally {
        stopLoading();
        setLoading(false);
      }
    }

    if (slug) {
      fetchStory();
    }
  }, [slug]);

  return { story, loading, error };
}
