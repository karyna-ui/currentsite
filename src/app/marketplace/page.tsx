import StoryBlokComponentMap from "@/app/components/globals/storyblok-component-map";
import { getStoryblokStory } from "@/utils/getStoryblokStory";
import type { Blok } from "@/libs/types/const";

/**
 * GPUs (marketplace) page redesign. Fetches the real `marketplace` story and
 * renders it with code-side overrides:
 *   - updated hero copy,
 *   - a new capacity section under the hero,
 *   - updated values / comparison / FAQ copy,
 *   - a workloads section and a final CTA block.
 *
 * INTERIM: the override copy below belongs in Storyblok (new fields/blocks on
 * the `marketplace` story). Move it there and delete these constants once the
 * CMS is updated — the transformations preserve every other block in place.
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

// New header/subheader copy applied on top of the existing hero block.
const HERO_EYEBROW = "High-Performance GPU Infrastructure";
const HERO_TITLE_LINES = [
  { _uid: "tl1", component: "text-line", text: "Deploy" },
  { _uid: "tl2", component: "text-line", text: "Instantly" },
];
const HERO_TEXT =
  "Rent GPUs for AI training, fine-tuning, inference, and production, with H100, H200, and B200 capacity available in minutes.";
const HERO_BUTTONS = [
  btn(
    "Deploy GPU Instance",
    "PURPLE",
    "https://app.hyperbolic.ai/signup?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=hero_launch"
  ),
  btn(
    "Schedule a Call",
    "SECONDARY",
    "https://calendly.com/d/cq79-jyv-jg4/hyperbolic-sales-demo?utm_source=hyperbolic_website&utm_medium=cta&utm_campaign=marketplace&utm_content=hero_sales"
  ),
];

// The capacity section inserted directly under the hero.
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

// Built for Real AI Workloads — inserted under the "How it Works" (tab-list) block.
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

// FAQ content applied to the existing faq-traditional block at the bottom.
const FAQ_ITEMS = [
  {
    _uid: "faq-0",
    question: "How much does it cost to rent a GPU?",
    answer:
      "GPU rentals on Hyperbolic start at $3.19/hr for an NVIDIA H100 SXM. H200s are $3.99/hr and B200s are $5.99/hr, with pricing refreshed weekly based on the best available rates from suppliers. You pay only for what you use, with no charges for failed instances. Payment works by credit card or Stripe.",
  },
  {
    _uid: "faq-1",
    question: "How does billing work?",
    answer:
      "You only pay for compute that successfully comes online. Billing starts when your instance is ready and is metered based on actual usage. Most teams can pay as they go by credit card. Larger commitments can be paid upfront or structured through a reserved agreement. If an instance fails to start, you are not charged.",
  },
  {
    _uid: "faq-2",
    question: "Is there a minimum commitment or contract to rent a GPU?",
    answer:
      "No. On-demand GPU instances do not require a minimum term or contract. You can launch capacity for a quick experiment, a benchmark, a fine-tuning job, or a multi-day training run, then shut it down when the work is complete. For teams that need guaranteed capacity for longer-running workloads, reserved clusters provide dedicated GPUs without preemption.",
  },
  {
    _uid: "faq-4",
    question: "Can I rent a multi-GPU cluster for distributed training?",
    answer:
      "Yes. Clustered allocation scales from a single node to 1000+ GPUs and deploys in minutes, with high-bandwidth interconnects to keep throughput high and latency low for data- and model-parallel training. Renting GPUs in a cluster also unlocks additional savings versus provisioning nodes individually.",
  },
  {
    _uid: "faq-5",
    question: "What is the difference between On-Demand and Reserved GPUs?",
    answer:
      "Both options are available through the Hyperbolic app and run on the same platform and hardware. On-Demand GPUs are billed by usage with no fixed commitment, making them best for flexible, short-term, or unpredictable workloads. Reserved GPUs provide the same capacity at a discounted rate in exchange for a fixed-term commitment paid upfront. They are best for predictable, sustained workloads where you know you will need the capacity for the full reservation period.",
  },
];

// Final CTA block at the bottom of the page — the same imaged capacity-CTA
// pattern used on the other GPU pages.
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

// Replacement copy for the existing "values" block (Why Hyperbolic). The
// section keeps its original heading; the numbered list is replaced below.
const VALUES_TITLE = "Why AI Teams Choose Hyperbolic GPU Infrastructure";
const VALUES_ITEMS = [
  {
    title: "GPU infrastructure that scales with your workload",
    text: "Access H100, H200, and B200 capacity without traditional cloud procurement cycles or unnecessary operational complexity. Launch through a clean dashboard, automate provisioning through the API, and connect directly to your environment over SSH.",
  },
  {
    title: "Direct GPU access",
    text: "Run training, fine-tuning, inference, and compute-intensive workloads with direct access to your GPU environment and the control to configure it around your workload.",
  },
  {
    title: "Competitive pricing at every stage",
    text: "Launch GPUs when you need them, scale usage up or down, or reserve capacity for sustained workloads that require predictable availability.",
  },
  {
    title: "A clear path to production",
    text: "Start with flexible On-Demand capacity. As usage becomes more predictable, move into Reserved or Private Cloud infrastructure without starting over with a new compute partner.",
  },
].map((v, i) => ({ ...v, _uid: `val-${i + 1}`, component: "value-item" }));

export default async function Marketplace() {
  const story = await getStoryblokStory({ slug: "marketplace" });
  const original: Blok[] = story?.content?.body ?? [];

  // Preserve every existing block. Only update the hero copy, then insert the
  // new blocks in place.
  const body: Blok[] = [];
  original.forEach((blok) => {
    // Removed per request: the "Reserved Clusters / Guaranteed Capacity" block.
    if (blok.component === "smbs") return;

    if (blok.component === "marketplace-hero") {
      body.push({
        ...blok,
        eyebrow: HERO_EYEBROW,
        title_lines: HERO_TITLE_LINES,
        text: HERO_TEXT,
        buttons: HERO_BUTTONS,
      });
      body.push(...NEW_BLOCKS);
    } else if (blok.component === "tab-list") {
      body.push(blok);
      body.push(WORKLOADS_BLOCK);
    } else if (blok.component === "marketplace-comparison") {
      // Updated intro paragraph for the existing comparison block.
      body.push({
        ...blok,
        text: "Traditional cloud GPU access often means long procurement cycles, rigid commitments, and extra platform complexity. Hyperbolic gives AI-native teams, researchers, and developers a faster way to access GPU compute, from on-demand GPUs to reserved clusters and Private Cloud infrastructure.",
      });
    } else if (blok.component === "values") {
      body.push({
        ...blok,
        title: VALUES_TITLE,
        values: VALUES_ITEMS,
      });
    } else if (blok.component === "faq-traditional") {
      // FAQ section with the updated GPU-rental questions.
      body.push({ ...blok, faq_items: FAQ_ITEMS });
    } else {
      body.push(blok);
    }
  });

  // Final CTA closes the page, after the FAQ.
  body.push(CTA_BLOCK);

  return (
    <main className="page-marketplace">
      <StoryBlokComponentMap bloks={body} />
    </main>
  );
}
