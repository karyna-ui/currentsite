import StoryBlokComponentMap from "./components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";

export default async function Home() {
 const story = await getStoryblokStory({ slug: "home-page-new" });

  return (
    <main className="page-home">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
