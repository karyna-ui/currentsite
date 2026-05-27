/* eslint-disable @typescript-eslint/no-explicit-any */
import { getStoryblokApi } from "@storyblok/react";
import { initStoryblok } from "./initStoryblok";
import { draftMode } from "next/headers";

interface GetStoryblokStoryOptions {
  slug: string;
  options?: Record<string, any>;
}

export async function getStoryblokStory({
  slug,
  options = {},
}: GetStoryblokStoryOptions) {
  initStoryblok()

  const { isEnabled } = await draftMode()
  const isForceDraft = process.env.FORCE_STORYBLOK_DRAFT === 'true';
  const version = isEnabled || isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published';

  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(`cdn/stories/${slug}`, {
    version,
    ...options,
  });

  return data.story;
}