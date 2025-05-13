"use client"

import useStoryblokStory from "@/hooks/useStoryblokStory";
import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";

export default function Inference() {

  const { story } = useStoryblokStory({
    slug: "inference",
  });

  return (
    <main className="page-inference">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
