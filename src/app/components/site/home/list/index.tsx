"use client";

import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { GLPixelReveal } from "@/app/components/three/pixel-reveal";
import { Blok } from "@/libs/types/const";
import { useRef } from "react";
import "./style.scss";

type HomeListProps = {
  blok: Blok;
};

export function HomeList({ blok }: HomeListProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={sectionRef} className="home-list-section">
      <div className="layout-block">
        <Squares top bottom />
        <div className="home-list__title">
          <div className="layout-grid">
            <TitleBlok
              eyebrow={blok.eyebrow}
              title={blok.title}
              text={blok.text}
              buttons={blok.buttons}
            />
          </div>
          <GLPixelReveal
            options={{
              texture: "/textures/butterfly.png",
              contain: true,
            }}
          />

          {/*
          <div ref={imageRef} className="gl-image">
            <Image
              src="/textures/butterfly.png"
              alt="placeholder"
              width={1137}
              height={1524}
              draggable={false}
            />
          </div>
          */}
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
