"use client"
import useStoryblokStory from "@/hooks/useStoryblokStory";
import StoryBlokComponentMap from "./components/globals/storyblok-component-map";

export default function Home() {

  const { story } = useStoryblokStory({
    slug: 'home-page-new'
  })

  return (
    <main>
      <StoryBlokComponentMap bloks={story?.content?.body ?? []}/>
    </main>
  );
}
