"use client";

import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import useBreakpoints from "@/hooks/useBreakpoints";
import gsap, { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";
import { useWindowSize } from "usehooks-ts";
import "./style.scss";

export function HomeList() {
  const isDesktop = useBreakpoints();
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null);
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

    const section = sectionRef.current;
    const wrapper = wrapperRef.current as HTMLElement;

    gsap.set(cards.slice(1), { y: "100%" });
    const tl = gsap.timeline({ paused: true, stagger: 0 });
    const ol = gsap.timeline({ paused: true, stagger: 0 });

    cards.slice(1).forEach((card) => {
      gsap.set(card, { opacity: 0 });

      ol.to(card, { opacity: 1, ease: "power3.out" });
      tl.to(card, { y: 0 });
    });

    triggerRef.current = ScrollTrigger.create({
      trigger: section,
      start: `${wrapper.offsetTop + wrapper.offsetHeight / 2}px 50%`,
      end: `+=${cards.length * 1.5 * 100}%`,
      pin: true,
      scrub: true,
      onUpdate: ({ progress }) => {
        tl.progress(progress);
        ol.progress(progress);
      },
    });

    triggerRef.current.refresh();

    return () => {
      tl.kill();
      ol.kill();
      if (triggerRef.current) {
        triggerRef.current.kill();
        triggerRef.current = null;
      }
    };
  }, [isDesktop, width]);

  return (
    <section ref={sectionRef}>
      <div className="home-list__title">
        <div className="layout-grid">
          <Squares top />
          <TitleBlok />
        </div>
      </div>
      <div ref={wrapperRef} className="home-list">
        <div className="layout-grid">
          <Squares bottom />
          <div className="home-list__content layout-grid">
            <div className="home-list__content__wrapper">
              {[...Array(4)].map((_, i) => (
                <Card
                  key={i}
                  feature
                  index={`${i + 1}`.toString().padStart(2, "0")}
                  ref={(el) => {
                    if (el) cardsRef.current[i] = el;
                  }}
                />
              ))}
            </div>
            <div className="home-list--scrollbar">1</div>
          </div>
        </div>
      </div>
    </section>
  );
}
