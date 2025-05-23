"use client";

import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Parallax } from "@/app/components/common/animations/parallax";
import { A } from "@/app/components/globals/a-div";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { VoiceRecorder } from "@/app/components/globals/voice-recorder";
import useStoryblokStory from "@/hooks/useStoryblokStory";
import { Blok } from "@/libs/types/const";
import clsx from "clsx";
import gsap, { ScrollTrigger } from "gsap/all";
import Image from "next/image";
import { useEffect, useState } from "react";
import "./style.scss";

gsap.registerPlugin(ScrollTrigger);

export function Faq() {
  const { story } = useStoryblokStory({
    slug: "global-faq-section",
    options: {
      resolve_relations: ["faq-section.ai_context"],
    },
  });

  const { content: blok } = story ?? {};

  const [text, setText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isRecording, setRecording] = useState(false);

  const speakText = async (text: string) => {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, voice: blok?.ai_voice }),
    });

    if (!res.ok) {
      console.error("TTS failed");
      setLoading(false);
      return;
    }

    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.play();
    setLoading(false);
  };

  const getResponse = async (text: string) => {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: text }),
    });

    const data = await res.json();
    speakText(data.answer);
  };

  useEffect(() => {
    if (text) {
      getResponse(text);
    }
  }, [text]);

  return (
    <section className="home-faq">
      <div className="layout-grid-large">
        <GlitchyLabels
          content={[
            "Inference",
            "Gpu rental",
            "ai workload",
            "fine-tuning",
            "training",
          ]}
        />

        <div className="home-faq__media">
          {blok?.image && (
            <Parallax>
              <Image
                className="home-faq__media--image"
                src={blok?.image.filename}
                alt={blok?.title}
                width={2000}
                height={1000}
              />
            </Parallax>
          )}

          <div className="home-faq__media--title">
            <p className="h1">
              <LetterReveal trigger>
                <span>{blok?.title}</span>
              </LetterReveal>
            </p>
            <p className="p-n">
              <LetterReveal trigger>
                <span>{blok?.text}</span>
              </LetterReveal>
            </p>
          </div>

          <div
            className={clsx("home-faq__media--mic", {
              "is-recording": isRecording,
            })}
          >
            <VoiceRecorder
              setText={setText}
              loading={loading}
              setLoading={setLoading}
              setRecording={setRecording}
            />
          </div>

          <div className="home-faq__media--actions">
            <label>
              <LetterReveal trigger>
                <span>ask me about</span>
              </LetterReveal>
            </label>
            <div className="item__holder">
              <div className="item__holder--list">
                {blok?.options?.map((item: Blok, i: number) => (
                  <A href={false} onClick={() => setText(item.text)} key={i}>
                    <span>{item.text}</span>
                  </A>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
