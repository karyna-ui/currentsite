"use client"

import useStoryblokStory from "@/hooks/useStoryblokStory";
import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";

export default function About() {

  const { story } = useStoryblokStory({
    slug: "about-new",
  });

  return (
    <main className="page-about">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
    </main>
  );
}
