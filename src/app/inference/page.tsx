"use client";

import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { InferenceHero } from "@/app/components/site/inference/hero";
import { PricingTab } from "@/app/components/site/inference/pricing-tab";
import useStoryblokStory from "@/hooks/useStoryblokStory";
export default function Inference() {
  const { story } = useStoryblokStory({
    slug: "inference",
  });

  return (
    <main className="page-inference">
      <InferenceHero />
      <StoryBlokComponentMap bloks={story?.content?.body ?? []} />
      <PricingTab />
    </main>
  );
}
