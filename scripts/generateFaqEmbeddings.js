import { apiPlugin, storyblokInit } from "@storyblok/js";
import 'dotenv/config';
import fs from "fs/promises";
import OpenAI from "openai";

const { storyblokApi } = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: "us",
  },
});

const isForceDraft = process.env.NEXT_PUBLIC_FORCE_STORYBLOK_DRAFT === 'true'
const version = isForceDraft || process.env.NODE_ENV !== 'production' ? 'draft' : 'published'

const fetchContextBlocks = async () => {
  const res = await storyblokApi?.get("cdn/stories", {
    starts_with: "faq-context-bloks/",
    version,
    per_page: 100,
  });

  return res?.data.stories.map((story) => {
    console.log("STORY: ", story)

    return {
      id: story.uuid,
      title: story.content.title,
      content: story.content.content,
    }
  })
};

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const generateEmbedding = async (text) => {
  const res = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  return res.data[0].embedding;
};

const generateAndSave = async () => {
  const chunks = await fetchContextBlocks();

  const embeddedChunks = await Promise.all(
    chunks.map(async (chunk) => ({
      id: chunk.id,
      title: chunk.title,
      content: chunk.content,
      embedding: await generateEmbedding(chunk.content),
    }))
  );

  await fs.writeFile(
    "public/faq-embeddings.json",
    JSON.stringify(embeddedChunks, null, 2),
    "utf-8"
  );

  console.log("✅ Embeddings saved to public/faq-embeddings.json");
};

generateAndSave().catch((err) => {
  console.error("❌ Failed to generate embeddings:", err);
});