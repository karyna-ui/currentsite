import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { FooterClient } from "./client";
import "./style.scss";

export async function Footer() {
  const story = await getStoryblokStory({
    slug: "config-new",
  });

  return <FooterClient story={story?.content ?? {}} />;
}
