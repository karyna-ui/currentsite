
import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";

export default async function Inference() {
  const story = await getStoryblokStory({
    slug: "inference",
  });

  return (
    <main className="page-inference">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
