import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import embeddings from '@/../public/faq-embeddings.json';
import { cosineSimilarity } from '@/utils/cosineSimilarity';
import 'dotenv/config';

type EmbeddedChunk = {
  id: string;
  title?: string;
  content: string;
  embedding: number[];
};

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: Request) {
  const { question } = await req.json();

  const embeddingRes = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: question,
  });

  const questionEmbedding = embeddingRes.data[0].embedding;

  // Rank by cosine similarity
  const ranked = (embeddings as EmbeddedChunk[])
    .map((chunk) => ({
      ...chunk,
      similarity: cosineSimilarity(chunk.embedding, questionEmbedding),
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, 3); // Top 3

  const context = ranked.map(c => c.content).join('\n\n');

  const messages: { role: 'system' | 'user'; content: string }[] = [
    {
      role: 'system',
      content: 'You are an AI assistant that answers questions based on company documentation.',
    },
    {
      role: 'user',
      content: `Context:\n${context}\n\nQuestion:\n${question}`,
    },
  ] as const;

  const chatRes = await openai.chat.completions.create({
    model: 'gpt-4',
    messages,
  });

  const answer = chatRes.choices[0].message.content;

  return NextResponse.json({ answer });
}