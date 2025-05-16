"use client";

import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { GLPixelReveal } from "@/app/components/three/pixel-reveal";
import useBreakpoints from "@/hooks/useBreakpoints";
import { Blok } from "@/libs/types/const";
import gsap, { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";
import { useWindowSize } from "usehooks-ts";
import "./style.scss";
type HomeListProps = {
  blok: Blok;
};

export function HomeList({ blok }: HomeListProps) {
  const isDesktop = useBreakpoints();
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { width } = useWindowSize();

  useEffect(() => {
    const cards = cardsRef.current.slice(0);

    if (!isDesktop) {
      // when NOT desktop, kill the trigger if it exists
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }

      gsap.set(cards.slice(1), { y: "0%", opacity: 1 });

      return;
    }

    // const section = sectionRef.current;
    const wrapper = wrapperRef.current as HTMLElement;
    const scroller = scrollerRef.current as HTMLElement;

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

      tl.to(card, { y: 0 });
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
        gsap.set(scroller, { y: `${progress * 100}%` });
      },
    });

    triggerRef.current.refresh();

    gsap.set(imageRef.current, { y: "20%" });
    gsap.to(imageRef.current, {
      y: "-20%",
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 100%",
        end: "bottom 20%",
        scrub: true,
      },
    });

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
