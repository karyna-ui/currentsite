"use client";
import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import useBreakpoints from "@/hooks/useBreakpoints";
import gsap, { ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";
import "./style.scss";

export function HomeCards() {
  const isDesktop = useBreakpoints();
  const sectionRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const triggerRef = useRef<ScrollTrigger | null>(null); // <-- save ScrollTrigger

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
    // const wrapper = wrapperRef.current;

    gsap.set(cards.slice(1), { y: "100%" });
    const tl = gsap.timeline({ paused: true, stagger: 0.5 });
    const ol = gsap.timeline({ paused: true, stagger: 0.5 });

    cards.slice(1).forEach((card) => {
      gsap.set(card, { opacity: 0 });

      ol.to(card, { opacity: 1, ease: "power3.out" });
      tl.to(card, { y: 0 });
    });

    triggerRef.current = ScrollTrigger.create({
      trigger: section,
      start: "50% 50%",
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
  }, [isDesktop]);

  return (
    <>
      <section className="home-cards__title">
        <div className="home-cards__title layout-grid">
          <TitleBlok />
        </div>
      </section>
      <section ref={sectionRef} className="home-cards">
        <div className="layout-grid">
          <div className="home-cards__content layout-grid">
            <div ref={wrapperRef} className="home-cards__content__wrapper">
              {[...Array(4)].map((_, i) => (
                <Card
                  key={i}
                  ref={(el) => {
                    if (el) cardsRef.current[i] = el;
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
