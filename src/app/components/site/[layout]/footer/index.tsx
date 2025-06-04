import "./style.scss";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { FooterClient } from "./client";

export async function Footer() {
  const story = await getStoryblokStory({
    slug: "config-new",
  });

  return (
    <FooterClient story={story?.content ?? {}}/>
  );
}
