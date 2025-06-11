"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import ButtonRender from "@/app/components/globals/button-render";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { GLBackground } from "@/app/components/three/background";
import { useLenis } from "@/libs/lenis";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import gsap from "gsap/all";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./style.scss";

export function AboutHero() {
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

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

  if (!blok) return null

  return (
    <section className="about-hero" {...storyblokEditable(blok)}>
      <GlitchyLabels
        content={["Ecosystem", "AI Innovation", "Open", "Accelerate"]}
      />

      <GLBackground />

      <div className="gl-image">
        <Image
          loader={storyblokLoader}
          src={blok.image.filename.replace("https://a", "https://a2")}
          alt="Hero image"
          width={1024}
          height={1024}
        />
      </div>

      <div className="about-hero__wrapper layout-grid">
        <h1
          ref={titleRef}
          className="display about-hero__title layout-grid-inner"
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
        <div className="about-hero__content">
          <div>
            <p className="p-m text-gray">{blok?.text}</p>
            <div className="flex gap-4 items-center">
              <ButtonRender buttons={blok.buttons} />
            </div>
          </div>
        </div>
        <div className="about-hero__arrows">
          <span>↗↗</span>
        </div>
      </div>
    </section>
  );
}
