
import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { notFound } from "next/navigation";
import "./style.scss";

export default async function Inference() {
  // The inference story can be missing in Storyblok (it has been
  // unpublished/removed as Inference is retired from the site). A missing
  // story must render a 404, not throw and fail the whole build at
  // prerender time.
  let story = null;
  try {
    story = await getStoryblokStory({
      slug: "inference",
    });
  } catch {
    // Handled below — a missing story 404s.
  }

  if (!story?.content) notFound();

  return (
    <main className="page-inference">
      <StoryBlokComponentMap bloks={story.content.body ?? []} />
    </main>
  );
}
