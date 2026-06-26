import { getStoryblokStory } from "@/utils/getStoryblokStory";
import { getAllBlogPosts } from "@/utils/getAllBlogPosts";
import { LatestUpdates } from "@/app/components/site/home/latest-updates";
import { UseCases } from "@/app/components/site/home/use-cases";
import { WhoItsFor } from "@/app/components/site/home/who-its-for";
import StoryBlokComponentMap from "./components/globals/storyblok-component-map";

export default async function Home() {
  const story = await getStoryblokStory({ slug: "home-page-new" });

  const articles = await getAllBlogPosts();
  const latestArticles = [...articles]
    .filter((a) => a?.content?.thumbnail?.length)
    .sort(
      (a, b) =>
        new Date(b.content?.date ?? 0).getTime() -
        new Date(a.content?.date ?? 0).getTime()
    )
    .slice(0, 9);

  // Inject code-driven sections at specific points in the Storyblok body:
  //   • WhoItsFor  — just above the stats block
  //   • UseCases + LatestUpdates — just above the FAQ section
  const body = story.content?.body ?? [];
  const statsIndex = body.findIndex((blok) => blok.component === "home-stats");
  const faqIndex = body.findIndex(
    (blok) =>
      blok.component === "faq-section" || blok.component === "faq-traditional"
  );

  const cutFaq = faqIndex === -1 ? body.length : faqIndex;
  const cutStats = statsIndex === -1 ? cutFaq : statsIndex;

  const beforeStats = body.slice(0, cutStats);
  const statsToFaq = body.slice(cutStats, cutFaq);
  const fromFaq = body.slice(cutFaq);

  // Structured data (JSON-LD) for the homepage: Organization, WebSite, and a
  // FAQPage built from the live Storyblok FAQ — eligible for rich results.
  const SITE_URL = "https://www.hyperbolic.ai";
  const faqBlok = body.find((blok) => blok.component === "faq-traditional");
  const faqItems = ((faqBlok?.faq_items ?? []) as Array<{
    question?: string;
    answer?: string;
  }>).filter((item) => item?.question && item?.answer);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Hyperbolic",
        url: SITE_URL,
        logo: `${SITE_URL}/open-graph.png`,
        description:
          "Hyperbolic is the Open-Access AI Cloud, providing on-demand GPU compute and an OpenAI-compatible inference API for AI teams.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Hyperbolic",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      ...(faqItems.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${SITE_URL}/#faq`,
              mainEntity: faqItems.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: String(item.answer)
                    .replace(/\s*\n+\s*/g, " ")
                    .trim(),
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="page-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StoryBlokComponentMap bloks={beforeStats} />
      <WhoItsFor />
      <StoryBlokComponentMap bloks={statsToFaq} />
      <UseCases />
      <LatestUpdates articles={latestArticles} />
      <StoryBlokComponentMap bloks={fromFaq} />
    </main>
  );
}
