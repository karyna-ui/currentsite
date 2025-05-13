"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { GLImage } from "@/app/components/three/image";
import type { Blok } from "@/libs/types/const";
import { ButtonType } from "@/libs/types/const";
import { useEffect, useState } from "react";
import "./style.scss";

interface HomeHeroProps {
  blok: {
    buttons: Blok[];
    title_lines: Blok[];
    text: string;
  };
}

export function HomeHero({ blok }: HomeHeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % blok.title_lines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [blok.title_lines.length]);

  return (
    <section className="home-hero">
      <GLImage options={{ texture: "/textures/placeholder.webp" }} />
      <div className="layout-grid">
        <Squares bottom />
        <h1 className="display home-hero__title layout-grid-inner">
          {blok?.title_lines?.map((item, i) => {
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
            return <span key={i}>{item.text}</span>;
          })}
        </h1>
        <div className="home-hero__content">
          <div>
            <p className="p-m">{blok?.text}</p>
            <div className="flex gap-4">
              {blok?.buttons?.map((item, index) => {
                return (
                  <Button
                    key={index}
                    href={item.link[0].url.url}
                    label={item.link[0].text}
                    type={ButtonType[item.type as keyof typeof ButtonType]}
                  />
                );
              })}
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
