"use client"
// import { HomeList } from "./components/site/home/list";
import { HomeServices } from "./components/site/home/services";
import { HomeStats } from "./components/site/home/stats";
import useStoryblokStory from "@/hooks/useStoryblokStory";
import StoryBlokComponentMap from "./components/globals/storyblok-component-map";

export default function Home() {

  const { story } = useStoryblokStory({
    slug: 'home-page-new'
  })

  return (
    <main>
      <StoryBlokComponentMap bloks={story?.content?.body ?? []}/>
      {/* <HomeList /> */}
      <HomeServices />
      <HomeStats />
    </main>
  );
}
