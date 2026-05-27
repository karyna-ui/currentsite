"use client";

import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { useRef } from "react";
import "./style.scss";
import FakeTerminal from "./terminal";

export function HomeList() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;
  return (
    <section
      ref={sectionRef}
      className="home-list-section"
      {...storyblokEditable(blok)}
    >
      <div className="layout-block">
        <Squares top bottom />
        <div className="home-list__hero">
          <div className="layout-grid">
            <div className="home-list__hero__content">
              <TitleBlok
                eyebrow={blok.eyebrow}
                title={blok.title}
                text={blok.text}
                buttons={blok.buttons}
              />
            </div>
            <div className="home-list__hero__terminal">
              <FakeTerminal
                prompt="$"
                steps={[
                  { type: "cmd", text: 'curl -X POST "https://api.hyperbolic.xyz/v1/chat/completions" \\' },
                  { type: "out", text: '  -H "Authorization: Bearer $API_KEY" \\' },
                  { type: "out", text: '  -d \'{"model": "meta-llama/Llama-3-70B", \\' },
                  { type: "out", text: '      "messages": [{"role": "user", "content": "Hello!"}]}\'' },
                  { type: "pause", ms: 800 },
                  { type: "out", text: "" },
                  { type: "out", text: '{"choices": [{"message": {' },
                  { type: "out", text: '  "content": "Hello! How can I help you today?"' },
                  { type: "out", text: '}}], "model": "meta-llama/Llama-3-70B"}' },
                ]}
              />
            </div>
          </div>
        </div>

        <div ref={wrapperRef} className="home-list">
          <div className="layout-grid">
            <div className="home-list__content layout-grid">
              <div className="home-list__content__wrapper">
                {blok.cards.map((card: Blok, i: number) => (
                  <Card
                    key={i}
                    feature
                    blok={card}
                    index={`${i + 1}`.toString().padStart(2, "0")}
                    ref={(el) => {
                      if (el) cardsRef.current[i] = el;
                    }}
                  />
                ))}
              </div>
              <div className="home-list--scrollbar">
                <div className="home-list--scrollbar__wrapper">
                  <div
                    ref={scrollerRef}
                    className="home-list--scrollbar__wrapper--scroller"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
