"use client";
import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import { GLImage } from "@/app/components/three/image";
import useBreakpoints from "@/hooks/useBreakpoints";
import { Blok } from "@/libs/types/const";
import gsap, { ScrollTrigger } from "gsap/all";
import { useEffect, useRef, useState } from "react";
import { useWindowSize } from "usehooks-ts";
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
  const isDesktop = useBreakpoints();
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const { width } = useWindowSize();
  const [counter, setCounter] = useState(1);

  useEffect(() => {
    const cards = cardsRef.current.slice(0);

    if (!isDesktop) {
      // when NOT desktop, kill the trigger if it exists
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }

      gsap.set(cards, { y: "0%", opacity: 1, scale: 1, z: 0 });
      return;
    }

    // const section = sectionRef.current as HTMLElement;
    const wrapper = wrapperRef.current as HTMLElement;

    gsap.set(cards.slice(1), { y: "100%" });
    const tl = gsap.timeline({ paused: true, stagger: 0 });
    const ol = gsap.timeline({ paused: true, stagger: 0 });

    cards.slice(1).forEach((card, i) => {
      gsap.set(card, {
        opacity: 1,
        z: 30,
        y:
          wrapper.offsetHeight +
          (window.innerHeight - wrapper.offsetHeight) / 2,
      });

      const totalCards = cards.length - 1;
      const cardIndex = i + 1;
      const cardStart = (cardIndex - 1) / totalCards;
      const cardEnd = cardIndex / totalCards;

      const mapProgress = (overallProgress: number) => {
        if (overallProgress < cardStart) return 0;
        if (overallProgress > cardEnd) return 1;
        return (overallProgress - cardStart) / (cardEnd - cardStart);
      };

      ol.to(card, {
        opacity: 1,
        ease: "power3.out",
        onUpdateParams: [i],
        onUpdate: () => {
          const p = 1 - mapProgress(ol.progress());
          gsap.set(cards[i], { opacity: p, z: (1 - p) * -30 });
        },
      });

      tl.to(card, { y: 0, z: 0 });
    });

    triggerRef.current = ScrollTrigger.create({
      trigger: wrapper,
      //start: `${wrapper.offsetTop + wrapper.offsetHeight / 2}px 50%`,
      start: `${wrapper.offsetHeight / 2}px 50%`,
      end: `+=${cards.length * 1.5 * 100}%`,
      pin: true,
      scrub: true,
      onUpdate: ({ progress }) => {
        tl.progress(progress);
        ol.progress(progress);

        setCounter(
          Math.max(
            1,
            Math.min(
              cardsRef.current.length,
              Math.floor(progress * cardsRef.current.length) + 1
            )
          )
        );
      },
    });

    triggerRef.current.refresh();

    return () => {
      tl.revert().kill();
      ol.revert().kill();

      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }
    };
  }, [isDesktop, width]);

  return (
    <section ref={sectionRef} className="home-cards-section">
      <div className="home-cards-section__background" />
      <GLImage
        options={{
          texture: "/textures/gpu-outlined.webp",
          heatMap: "/textures/gpu-heatmap.webp",
          contain: false,
          dynamic: true,
          radius: 0.75,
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
              <Label className="counter desktop-only" readonly>
                {counter}/{cardsRef.current.length}
              </Label>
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
