import { getStoryblokStory } from "@/utils/getStoryblokStory";
import StoryBlokComponentMap from "./components/globals/storyblok-component-map";

export default async function Home() {
  const story = await getStoryblokStory({ slug: "home-page-new" });

  return (
    <main className="page-home">
      <StoryBlokComponentMap bloks={story.content?.body ?? []} />
    </main>
  );
}
