"use client";

import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { A } from "@/app/components/globals/a-div";
import { VoiceRecorder } from "@/app/components/globals/voice-recorder";
import { Blok } from "@/libs/types/const";
import clsx from "clsx";
import Image from "next/image";
import { useEffect, useState } from "react";
import "./style.scss";
import useStoryblokStory from "@/hooks/useStoryblokStory";

export function Faq() {

  const { story } = useStoryblokStory({
    slug: "global-faq-section",
    options: {
      resolve_relations: ["faq-section.ai_context"]
    }
  });

  const { content: blok } = story ?? {}

  console.log(blok)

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
        <div className="home-faq__media">
          <Image
            src={blok?.image.filename}
            alt="FAQ"
            width={1920}
            height={810}
          />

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
                  <ContentReveal key={i} trigger>
                    <A href={false} onClick={() => setText(item.text)}>
                      <span>{item.text}</span>
                    </A>
                  </ContentReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
