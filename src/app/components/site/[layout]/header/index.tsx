import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { HeaderClient } from "./client";
import "./style.scss";

export async function Header() {
  const story = await getStoryblokStory({
    slug: "config-new",
  });

  return (
    <HeaderClient story={story?.content ?? {}}/>
  );
}
