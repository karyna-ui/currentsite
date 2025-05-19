"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { Link } from "@/app/components/globals/link";
import { GLBackground } from "@/app/components/three/background";
import { GLPixelReveal } from "@/app/components/three/pixel-reveal";
import type { Blok } from "@/libs/types/const";
import { ButtonType } from "@/libs/types/const";
import { useEffect, useRef, useState } from "react";
import "./style.scss";

interface InferenceHeroProps {
  blok: Blok;
}

export function InferenceHero({ blok }: InferenceHeroProps) {
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % blok.title_lines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [blok.title_lines.length]);

  return (
    <section className="inference-hero">
      <GLBackground />

      <div className="left-image">
        <GLPixelReveal
          options={{
            texture: blok.image_left.filename,
            contain: true,
          }}
        />
      </div>
      <div className="right-image">
        <GLPixelReveal
          options={{
            texture: blok.image_right.filename,
            contain: true,
          }}
        />
      </div>

      <div className="inference-hero__wrapper">
        <Squares bottom />
        <h1
          ref={titleRef}
          className="display inference-hero__title"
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
        <div className="inference-hero__content">
          <div>
            <p className="p-m">{blok?.text}</p>
            <div className="flex gap-4 items-center">
              {blok.buttons?.map((item: Blok, index: number) => {
                if (item.type === "link") {
                  return (
                    <Link key={index} href={item.link[0].url.url}>
                      {item.link[0].text}
                    </Link>
                  );
                }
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
      </div>
    </section>
  );
}
