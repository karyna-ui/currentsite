import { NextRequest, NextResponse } from "next/server";
import { OpenAI } from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function POST(req: NextRequest) {
  const { text, voice } = await req.json();

  if (!text) {
    return NextResponse.json({ error: "Text is required" }, { status: 400 });
  }

  const response = await openai.audio.speech.create({
    model: "tts-1",
    voice: voice,
    input: text,
    response_format: "opus"
  });

  const audioBuffer = Buffer.from(await response.arrayBuffer());

  return new NextResponse(audioBuffer, {
    headers: {
      "Content-Type": "audio/ogg; codecs=opus",
      "Content-Disposition": "inline; filename=\"speech.opus\"",
    },
  });
}