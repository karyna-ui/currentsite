/* eslint-disable @typescript-eslint/no-explicit-any */
import { getStoryblokApi } from "@storyblok/react";
import { initStoryblok } from "./initStoryblok";

const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === "true";
const version =
  isForceDraft || process.env.NODE_ENV !== "production" ? "draft" : "published";

interface GetStoryblokStoryOptions {
  slug: string;
  options?: Record<string, any>;
}

export async function getStoryblokStory({
  slug,
  options = {},
}: GetStoryblokStoryOptions) {
  initStoryblok()
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
    version,
    ...options,
  });

  return data.story;
}