"use client";
import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { GLImage } from "@/app/components/three/image";
import { Blok } from "@/libs/types/const";
import { useRef } from "react";
import "./style.scss";

type HomeCardsProps = {
  blok: {
    eyebrow: string;
    text: string;
    title: Blok[];
    buttons: Blok[];
    cards: Blok[];
  };
};

export function HomeCards({ blok }: HomeCardsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  return (
    <section ref={sectionRef} className="home-cards-section">
      <div className="home-cards-section__background" />
      <GLImage
        options={{
          texture: "/textures/gpu-outlined.png",
          heatMap: "/textures/gpu-heatmap.png",
          contain: false,
          dynamic: true,
          radius: 0.75,
          hover: false,
          autoplay: true,
        }}
      />
      <div className="layout-block">
        <Squares top bottom />
        <div className="home-cards__title">
          <div className="home-cards__title layout-grid">
            <TitleBlok
              title={blok.title}
              eyebrow={blok.eyebrow}
              text={blok.text}
              buttons={blok.buttons}
            />
          </div>
        </div>
        <div ref={wrapperRef} className="home-cards">
          <div className="layout-grid">
            <div className="home-cards__content layout-grid">
              <div className="home-cards__content__wrapper">
                {blok.cards.map((card, i) => (
                  <Card
                    key={i}
                    index={`${i + 1}/${cardsRef.current.length}`}
                    ref={(el) => {
                      if (el) cardsRef.current[i] = el;
                    }}
                    blok={card}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
