
import "./style.scss";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { FaqClient } from './client'
import { StoryblokContextProvider } from "@/libs/storyblok/context";

export async function Faq() {
  const story = await getStoryblokStory({
    slug: "global-faq-section",
    options: {
      resolve_relations: ["faq-section.ai_context"],
    },
  });

  return (
    <section className="home-faq">
      <div className="layout-grid-large">
        <StoryblokContextProvider blok={story} options={{}} key={story._uid}>
          <FaqClient/>
        </StoryblokContextProvider>
      </div>
    </section>
  );
}
