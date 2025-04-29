import { StoryblokApi } from "../../__backup/hooks/storyblok";

const PER_PAGE = 100;

const fetchBlogPostsByPage = async (page) => {
  const { data } = await new StoryblokApi({
    draft: false,
  }).get("cdn/stories", {
    starts_with: "blog/",
    is_startpage: false,
    page,
    per_page: PER_PAGE,
  });
  return data.stories;
};

export const fetchAllBlogPosts = async (page = 1) => {
  const stories = await fetchBlogPostsByPage(page);
  if (stories.length < PER_PAGE) {
    return stories;
  }
  const moreStories = await fetchAllBlogPosts(page + 1);
  return [...stories, ...moreStories];
};
