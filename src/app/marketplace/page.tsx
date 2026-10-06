import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import type { Blok } from "@/libs/types/const";
import "./style.scss";

/**
 * GPUs (marketplace) page. The page renders the `marketplace` story exactly
 * as authored in Storyblok — all copy and blocks (hero, capacity, values,
 * comparison, workloads, FAQ, final CTA) live there.
 *
 * NOTE: requires the story version that includes the `marketplace-capacity` /
 * `marketplace-workloads` blocks (in draft since 2026-08-05) to be PUBLISHED.
 */

export default async function Marketplace() {
  const story = await getStoryblokStory({ slug: "marketplace" });
  const body: Blok[] = story?.content?.body ?? [];

  return (
    <main className="page-marketplace">
      <StoryBlokComponentMap bloks={body} />
    </main>
  );
}
