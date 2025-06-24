import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";

export const revalidate = 0;

export default async function Marketplace() {
  const story = await getStoryblokStory({
    slug: "marketplace",
  });

  return (
    <main className="page-marketplace">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
