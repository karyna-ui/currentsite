"use client";
import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import { useRef } from "react";
import "./style.scss";

export function HomeCards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null

  return (
    <section ref={sectionRef} className="home-cards-section" {...storyblokEditable(blok)}>
      <div className="home-cards-section__background" />

      {/* 
      <GLImage
        options={{
          texture: "/textures/flower.png",
          contain: true,
        }}
      />
      */}
      <div className="gl-image">
        <Image src="/textures/flower.png" alt="flower" fill />
      </div>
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
                {blok.cards.map((card: Blok, i: number) => (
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
