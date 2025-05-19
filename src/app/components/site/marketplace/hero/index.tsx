"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import Squares from "@/app/components/common/utils/squares";
import { GLBackground } from "@/app/components/three/background";
import { GLImage } from "@/app/components/three/image";
import { useLenis } from "@/libs/lenis";
import type { Blok } from "@/libs/types/const";
import gsap from "gsap/all";
import { useEffect, useRef, useState } from "react";
import "./style.scss";
import ButtonRender from "@/app/components/globals/button-render";

interface MarketplaceProps {
  blok: Blok;
}

export function MarketplaceHero({ blok }: MarketplaceProps) {
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLenis(({ scroll }) => {
    const $span = titleRef.current?.querySelector(".line:last-child");
    if ($span) gsap.set($span, { x: -scroll / 10 });
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % blok.title_lines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [blok.title_lines.length]);

  return (
    <section className="marketplace-hero">
      <GLBackground />

      <GLImage
        options={{
          texture: "/textures/gpu-outlined.webp",
          heatMap: "/textures/gpu-heatmap.webp",
          contain: false,
          dynamic: true,
          radius: 0.75,
        }}
      />

      <div className="marketplace-hero__wrapper layout-grid">
        <Squares bottom />
        <span className="eyebrow">{blok.eyebrow}</span>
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
            <p className="p-m">{blok?.text}</p>
            <div className="flex gap-4 items-center">
              <ButtonRender buttons={blok.buttons}/>
            </div>
          </div>
        </div>
        <div className="marketplace-hero__arrows">
          <span>↗↗</span>
        </div>
      </div>
    </section>
  );
}
