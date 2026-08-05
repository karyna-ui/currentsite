import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import type { Blok } from "@/libs/types/const";

/**
 * GPUs (marketplace) page. All copy comes from the `marketplace` story in
 * Storyblok — edit it there, not here.
 *
 * TRANSITION: the capacity / workloads / final-CTA blocks now exist on the
 * story as a draft. Until that draft is published, the published story has no
 * such blocks, so this page falls back to injecting them code-side (identical
 * copy). Once the draft is published everywhere, delete the fallback
 * constants below and render the story body as-is.
 */

const btn = (text: string, type = "SECONDARY", url = "#") => ({
  _uid: `btn-${text}`,
  component: "button-link",
  type,
  link: [
    {
      _uid: `lnk-${text}`,
      component: "link-blok",
      text,
      url: { url, cached_url: url, linktype: "url", target: "_blank" },
    },
  ],
});

// Fallback: the capacity section inserted directly under the hero.
const NEW_BLOCKS: Blok[] = [
  {
    _uid: "gpu-capacity-intro",
    component: "marketplace-capacity",
    // Header is the h2 alone — no eyebrow, no intro copy (per design).
    title: {
      type: "doc",
      content: [
        // Bold mark renders as <strong>, styled purple in the capacity block.
        { type: "text", text: "GPU Infrastructure for " },
        { type: "text", text: "Every Stage", marks: [{ type: "bold" }] },
      ],
    },
    cards: [
      {
        _uid: "cap-card-1",
        title: "On-Demand GPUs",
        description:
          "Launch H100, H200, B200, and other high-performance GPUs in minutes with no commitment. Best for researchers, developers, and teams that need flexible, usage-based GPU access for experimentation, training, fine-tuning, batch jobs, and short-term workloads.",
        best_for: "Fast, flexible GPU access",
        commitment: "None",
        pricing: "Usage-based",
        buttons: [
          btn(
            "Explore On-Demand GPUs",
            "SECONDARY",
            "https://app.hyperbolic.ai/signup?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=on_demand"
          ),
        ],
      },
      {
        _uid: "cap-card-2",
        title: "Reserved Clusters",
        description:
          "Reserve dedicated GPU capacity at discounted rates with commitments under one year. Best for AI-native startups, research labs, and infrastructure teams running steady workloads that need predictable access without depending on on-demand availability.",
        best_for: "Predictable GPU capacity",
        commitment: "Under one year",
        pricing: "Discounted reserved rates",
        buttons: [
          btn(
            "Explore Reserved Clusters",
            "SECONDARY",
            "https://app.hyperbolic.ai/gpus?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=reserved_clusters"
          ),
        ],
      },
      {
        _uid: "cap-card-3",
        title: "Private Cloud",
        description:
          "Access Hyperbolic’s supplier network for dedicated GPU infrastructure at the lowest long-term rates. Best for teams ready to scale with predictable capacity, stronger infrastructure control, and longer-term GPU commitments.",
        best_for: "Long-term GPU infrastructure",
        commitment: "More than one year",
        pricing: "Lowest long-term rates",
        buttons: [
          btn(
            "Explore Private Cloud",
            "SECONDARY",
            "https://calendly.com/d/cq79-jyv-jg4/hyperbolic-sales-demo?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=private_cloud"
          ),
        ],
      },
    ],
  },
];

// Fallback: workloads — inserted under the "How it Works" (tab-list) block.
const WORKLOADS_BLOCK: Blok = {
  _uid: "gpu-workloads",
  component: "marketplace-workloads",
  eyebrow: "Workloads",
  title: "One GPU Cloud, Every Use Case",
  intro: "Hyperbolic gives builders access to GPU compute for:",
  items: [
    { _uid: "w1", text: "Foundation-model training" },
    { _uid: "w2", text: "Fine-tuning and LoRA" },
    { _uid: "w3", text: "Research experiments" },
    { _uid: "w4", text: "Batch compute jobs" },
    { _uid: "w5", text: "Evaluation and data processing pipelines" },
    { _uid: "w6", text: "Long-running training workloads" },
    { _uid: "w7", text: "Agent workflows and automation" },
    {
      _uid: "w8",
      text: "Production AI workloads that need predictable GPU capacity",
    },
  ],
};

// Fallback: final CTA block at the bottom of the page.
const CTA_BLOCK: Blok = {
  _uid: "gpu-final-cta",
  component: "marketplace-capacity",
  eyebrow: "Get started",
  title: "Deploy your first GPU instance in minutes",
  text: "Launch H100, H200, or B200 capacity directly in the app, or talk to our team about larger commitments and Private Cloud infrastructure.",
  image: { filename: "/images/cta-landscape.png", alt: "" },
  buttons: [
    btn(
      "Deploy GPU Instance",
      "PURPLE",
      "https://app.hyperbolic.ai/signup?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=footer_deploy"
    ),
    btn(
      "Schedule a Call",
      "SECONDARY",
      "https://calendly.com/d/cq79-jyv-jg4/hyperbolic-sales-demo?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=footer_sales"
    ),
  ],
};

export default async function Marketplace() {
  const story = await getStoryblokStory({ slug: "marketplace" });
  const original: Blok[] = story?.content?.body ?? [];

  // When the story already carries the new blocks (draft now, published once
  // released), render it as authored and skip every code-side injection.
  const cmsHasNewBlocks = original.some(
    (blok) => blok.component === "marketplace-capacity"
  );

  const body: Blok[] = [];
  original.forEach((blok) => {
    if (!cmsHasNewBlocks && blok.component === "smbs") return;

    body.push(blok);
    if (!cmsHasNewBlocks) {
      if (blok.component === "marketplace-hero") body.push(...NEW_BLOCKS);
      if (blok.component === "tab-list") body.push(WORKLOADS_BLOCK);
    }
  });
  if (!cmsHasNewBlocks) body.push(CTA_BLOCK);

  return (
    <main className="page-marketplace">
      <StoryBlokComponentMap bloks={body} />
    </main>
  );
}
