"use client";

import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Parallax } from "@/app/components/common/animations/parallax";
import { A } from "@/app/components/globals/a-div";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { VoiceChat } from "@/app/components/globals/voice-chat";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import "./style.scss";

export function FaqClient() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const [isRecording, setRecording] = useState(false);

  if (!blok) return null

  const content = blok.content;

  return (
    <>
      <GlitchyLabels
        content={[
          "Inference",
          "Gpu rental",
          "ai workload",
          "fine-tuning",
          "training",
        ]}
      />

      <div className="home-faq__media" {...storyblokEditable(blok)}>
        {content?.image && (
          <Parallax>
            <Image
              loader={storyblokLoader}
              className="home-faq__media--image"
              src={content?.image.filename}
              alt={content?.title}
              width={2000}
              height={1000}
            />
          </Parallax>
        )}

        <div className="home-faq__media--title">
          <p className="h1">
            <LetterReveal trigger>
              <span>{content?.title}</span>
            </LetterReveal>
          </p>
          <p className="p-n">
            <LetterReveal trigger>
              <span>{content?.text}</span>
            </LetterReveal>
          </p>
        </div>

        <div
          className={clsx("home-faq__media--mic", {
            "is-recording": isRecording,
          })}
        >
          <VoiceChat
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
              {content?.options?.map((item: Blok, i: number) => (
                <A key={i}>
                  <span>{item.text}</span>
                </A>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
