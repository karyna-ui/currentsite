"use client"
import { HomeCards } from "./components/site/home/cards";
import { HomeFeatures } from "./components/site/home/features";
import { HomeHero } from "./components/site/home/hero";
import { HomeList } from "./components/site/home/list";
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
      <HomeFeatures />
      <HomeCards />
      <HomeList />
      <HomeServices />
      <HomeStats />
    </main>
  );
}
