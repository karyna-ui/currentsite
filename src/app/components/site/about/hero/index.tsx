"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import { Button } from "@/app/components/globals/button";
import { Link } from "@/app/components/globals/link";
import { GLBackground } from "@/app/components/three/background";
import { GLPixelReveal } from "@/app/components/three/pixel-reveal";
import { useLenis } from "@/libs/lenis";
import type { Blok } from "@/libs/types/const";
import { ButtonType } from "@/libs/types/const";
import gsap from "gsap/all";
import { useEffect, useRef, useState } from "react";
import "./style.scss";

interface AboutHeroProps {
  blok: Blok;
}

export function AboutHero({ blok }: AboutHeroProps) {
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
    <section className="about-hero">
      <GLBackground />

      <GLPixelReveal
        options={{
          texture: blok.image.filename.replace(
            "https://a-us.storyblok.com",
            "https://a2-us.storyblok.com"
          ),

          contain: true,
        }}
      />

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
        <div className="about-hero__arrows">
          <span>↗↗</span>
        </div>
      </div>
    </section>
  );
}
