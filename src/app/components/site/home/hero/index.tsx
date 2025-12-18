"use client";
import Squares from "@/app/components/common/utils/squares";
import ButtonRender from "@/app/components/globals/button-render";
import { GLBackground } from "@/app/components/three/background";
import { SVGSurge } from "@/app/components/three/svg-surge";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { useRef } from "react";
import "./style.scss";

export function HomeHero() {
  const index = 1;
  const titleRef = useRef<HTMLHeadingElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  return (
    <section className="home-hero" {...storyblokEditable(blok)}>
      <GLBackground />

      <SVGSurge
        options={{
          svgPath: "/textures/hyperbola.svg",
          lineColor: "#666666",
          surgeColor: "#00ffff",
        }}
      />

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
                    <span>{item.text_items[index].text}</span>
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
      </div>
    </section>
  );
}
