import OpenAI from "openai";
import { NextRequest } from "next/server";
import embeddings from "@/../public/faq-embeddings.json";
import { cosineSimilarity } from "@/utils/cosineSimilarity";

export const runtime = "nodejs";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

type EmbeddedChunk = {
  id: string;
  title?: string;
  content: string;
  embedding: number[];
};

async function searchSimilarEmbeddings(userEmbedding: number[]): Promise<string> {
  const ranked = (embeddings as EmbeddedChunk[])
    .map((chunk) => ({
      ...chunk,
      similarity: cosineSimilarity(chunk.embedding, userEmbedding),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3);

  return ranked.map((c) => c.content).join("\n\n");
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return new Response("No file", { status: 400 });

  const transcriptRes = await openai.audio.transcriptions.create({
    file,
    model: "whisper-1",
  });

  const question = transcriptRes.text;

  const embeddingPromise = openai.embeddings.create({
    model: "text-embedding-3-small",
    input: question,
  });

  const embeddingRes = await embeddingPromise;
  const userEmbedding = embeddingRes.data[0].embedding;

  const context = await searchSimilarEmbeddings(userEmbedding);

  const chatRes = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content:
          "You are a helpful voice assistant answering user questions based only on the provided context. Respond with 1–2 clear and concise sentences. Do not mention that context was provided.",
      },
      {
        role: "user",
        content: `Context:\n${context}\n\nQuestion:\n${question}`,
      },
    ],
    max_tokens: 100,
  });

  const reply = chatRes.choices[0]?.message?.content ?? "I'm sorry, I don't know.";

  const speech = await openai.audio.speech.create({
    model: "tts-1",
    voice: "nova",
    input: reply,
    response_format: "mp3",
  });

  const buffer = Buffer.from(await speech.arrayBuffer());

  return new Response(buffer, {
    headers: {
      "Content-Type": "audio/mpeg",
      "Content-Disposition": "inline; filename=response.mp3",
    },
  });
}