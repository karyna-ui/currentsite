"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import Squares from "@/app/components/common/utils/squares";
import ButtonRender from "@/app/components/globals/button-render";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { GLBackground } from "@/app/components/three/background";
import { GLImage } from "@/app/components/three/image";
import { useLenis } from "@/libs/lenis";
import type { Blok } from "@/libs/types/const";
import gsap from "gsap/all";
import { useEffect, useRef, useState } from "react";
import "./style.scss";
import { storyblokEditable } from '@storyblok/js'
import { useStoryblokContext } from '@/libs/storyblok/context'

export function HomeHero() {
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

 
  if (!blok) return null;

  console.log(blok)

  

  return (
    <section className="home-hero" {...storyblokEditable(blok)}>
      <GlitchyLabels
        content={[
          "Inference",
          "Gpu rental",
          "ai workload",
          "fine-tuning",
          "training",
        ]}
      />
      <GLBackground />

      <GLImage
        options={{
          texture: "/textures/gpu-outlined.png",
          heatMap: "/textures/gpu-heatmap.png",
          contain: false,
          dynamic: true,
          radius: 0.75,
          hover: false,
          autoplay: true,
          lightMode: true,
        }}
      />
      {/*
      <div className="gl-image">
        <Image
          loader={storyblokLoader}
          src={blok.image.filename.replace("https://a", "https://a2")}
          alt="Hero image"
          width={1024}
          height={1024}
        />
      </div>
      */}

      <div className="home-hero__wrapper layout-grid">
        <Squares bottom />
        <h1
          ref={titleRef}
          className="display home-hero__title layout-grid-inner"
        >
          {blok?.title_lines?.map((item: Blok, i: number) => {
            if (item.component === "scramble-text") {
              return (
                <span key={i}>
                  <span key={index}>
                    <ScrambleText
                      symbols="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                      tweenLength={true}
                      speed={3}
                      revealDelay={0.015}
                    >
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
        <div className="home-hero__content">
          <div>
            <p className="p-m">{blok?.text}</p>
            <div className="flex gap-4 items-center">
              <ButtonRender buttons={blok.buttons} />
            </div>
          </div>
        </div>
        <div className="home-hero__arrows">
          <span>↗↗</span>
        </div>
      </div>
    </section>
  );
}
