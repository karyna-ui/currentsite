
import { getStoryblokApi } from "@storyblok/react";
import { initStoryblok } from "./initStoryblok";
import { Blok } from "@/libs/types/const";
const PER_PAGE = 100;

export async function getAllBlogPosts(page = 1): Promise<Blok[]> {
  initStoryblok()
  const storyblokApi = getStoryblokApi();

  const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === "true";
  const version =
    isForceDraft || process.env.NODE_ENV !== "production" ? "draft" : "published";

  const { data } = await storyblokApi.get("cdn/stories", {
    starts_with: "blog/",
    is_startpage: false,
    page,
    per_page: PER_PAGE,
    version,
  });

  const stories = data.stories;

  if (stories.length < PER_PAGE) {
    return stories;
  }

  const nextPageStories = await getAllBlogPosts(page + 1);
  return [...stories, ...nextPageStories];
}