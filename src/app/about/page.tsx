import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";

export default async function About() {

  const story = await getStoryblokStory({
    slug: "about-new",
  });

  return (
    <main className="page-about">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
