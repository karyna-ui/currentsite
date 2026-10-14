import { Blok } from "@/libs/types/const";

// TEMPORARY: new blog artwork. These images are already set on the posts in
// Storyblok, but only as unpublished drafts, and preview/production builds
// read published content. Keyed by post slug; delete an entry (and its file
// in public/images/blog) once that post is published in Storyblok.
const BLOG_THUMBNAIL_OVERRIDES: Record<string, { src: string; alt: string }> = {
  "introducing-forge-the-infrastructure-layer-behind-reliable-gpu-provisioning": {
    src: "/images/blog/introducing-forge.webp",
    alt: "Introducing Forge: the infrastructure layer behind reliable GPU provisioning",
  },
  "h200-price": {
    src: "/images/blog/nvidia-h200-price.webp",
    alt: "Buy vs Rent: NVIDIA H200 price in 2026",
  },
  // "Reserve On Demand" (the slug is mixed case in Storyblok).
  "Introducing-On-Demand-GPU-Reservations-Up-to-30-Days": {
    src: "/images/blog/reserve-on-demand.webp",
    alt: "On-Demand GPU Reservations",
  },
  "dedicated-inference-hosting": {
    src: "/images/blog/dedicated-model-hosting.webp",
    alt: "Dedicated Model Hosting",
  },
  "dr-yu-sun-ai-research": {
    src: "/images/blog/dr-yu-sun-research.webp",
    alt: "Research case study: Dr. Yu Sun, PhD, Postdoctoral at Stanford",
  },
  "ai-compute-planning-gpu-market": {
    src: "/images/blog/compute-planning.webp",
    alt: "Compute planning in a volatile GPU market",
  },
  "how-many-gpus-do-you-need": {
    src: "/images/blog/how-much-compute.webp",
    alt: "How much compute do you actually need?",
  },
  "comparing-nvidia-s-hopper-and-blackwell-architectures-for-ai-ml-practitioners": {
    src: "/images/blog/hopper-vs-blackwell.webp",
    alt: "Comparing NVIDIA's Hopper and Blackwell architectures",
  },
};

// The post's thumbnail media blok, or the local override for that slug (an
// image only, so it also replaces a video thumbnail).
export function blogThumbnail(slug: string | undefined, thumbnail?: Blok): Blok | undefined {
  const override = slug ? BLOG_THUMBNAIL_OVERRIDES[slug] : undefined;
  if (!override) return thumbnail;
  return {
    _uid: `thumbnail-override-${slug}`,
    component: "media",
    image: { filename: override.src, alt: override.alt },
  } as Blok;
}
