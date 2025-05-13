"use client"
import useStoryblokStory from "@/hooks/useStoryblokStory";
import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";

export default function Marketplace() {

  const { story } = useStoryblokStory({
    slug: "marketplace",
  });

  return (
    <main className="page-marketplace">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
