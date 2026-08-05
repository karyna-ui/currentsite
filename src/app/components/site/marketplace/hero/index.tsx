"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import Squares from "@/app/components/common/utils/squares";
import ButtonRender from "@/app/components/globals/button-render";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { GLBackground } from "@/app/components/three/background";
import { GLImage } from "@/app/components/three/image";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { useEffect, useRef, useState } from "react";
import "./style.scss";

export function MarketplaceHero() {
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % blok.title_lines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [blok.title_lines.length]);

  if (!blok) return null;

  return (
    <section className="marketplace-hero" {...storyblokEditable(blok)}>
      <GlitchyLabels
        content={[
          "1-2048 GPUs",
          "High-Performance Storage",
          "Infiniband Networking",
          "H100, H200, B200",
        ]}
      />

      <GLBackground />

      <Squares bottom />
      <div className="marketplace-hero__wrapper layout-grid">
        {/* <Squares bottom /> */}
        <span className="eyebrow t-h3">{blok.eyebrow}</span>
        <h1
          ref={titleRef}
          className="display marketplace-hero__title layout-grid-inner"
        >
          {blok?.title_lines?.map((item: Blok, i: number) => {
            if (item.component === "scramble-text") {
              return (
                <span key={i}>
                  <span key={index}>
                    <ScrambleText>
                      <span>{item.text_items[index].text}</span>
                    </ScrambleText>
                  </span>
                </span>
              );
            }
            return (
              <span className="line" key={i}>
                {item.text}
              </span>
            );
          })}
        </h1>
        <div className="marketplace-hero__content">
          <div>
            {String(blok?.text ?? "")
              .split(/\n{2,}/)
              .filter(Boolean)
              .map((para: string, i: number) => (
                <p className="p-m" key={i}>
                  {para}
                </p>
              ))}
            <div className="flex gap-4 items-center">
              <ButtonRender buttons={blok.buttons} />
            </div>
          </div>
        </div>
      </div>

      <GLImage
        options={{
          texture: "/textures/cluster-dark.png",
          heatMap: "/textures/cluster-heatmap.png",
          contain: false,
          dynamic: true,
          radius: 0.75,
          hover: false,
          autoplay: true,
          lightMode: true,
        }}
      />
    </section>
  );
}
