
import "./style.scss";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { FaqClient } from './client'

export async function Faq() {
  const story = await getStoryblokStory({
    slug: "global-faq-section",
    options: {
      resolve_relations: ["faq-section.ai_context"],
    },
  });

  const { content } = story ?? {};

  return (
    <section className="home-faq">
      <div className="layout-grid-large">
        <FaqClient content={content}/>
      </div>
    </section>
  );
}
