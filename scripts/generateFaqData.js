import { apiPlugin, storyblokInit } from "@storyblok/js";
import 'dotenv/config';
import fs from "fs/promises";

const { storyblokApi } = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: "us",
  },
});

const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === 'true';
const version = isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published';

const fetchContextBlocks = async () => {
  const res = await storyblokApi?.get("cdn/stories", {
    starts_with: "faq-context-bloks/",
    version,
    per_page: 100,
  });

  return res?.data.stories.map((story) => {
    return {
      id: story.uuid,
      title: story.content.title,
      content: story.content.content,
    };
  });
};

const saveRawFaqData = async () => {
  const chunks = await fetchContextBlocks();

  await fs.writeFile(
    "public/faq-data.json",
    JSON.stringify(chunks, null, 2),
    "utf-8"
  );

  console.log("FAQ data saved to public/faq-data.json");
};

saveRawFaqData().catch((err) => {
  console.error("Failed to fetch and save FAQ data:", err);
});