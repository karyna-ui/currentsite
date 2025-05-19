"use client";

import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { PricingTab } from "@/app/components/site/inference/pricing-tab";
import useStoryblokStory from "@/hooks/useStoryblokStory";
export default function Inference() {
  const { story } = useStoryblokStory({
    slug: "inference",
  });

  return (
    <main className="page-inference">
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
      <PricingTab />
    </main>
  );
}
