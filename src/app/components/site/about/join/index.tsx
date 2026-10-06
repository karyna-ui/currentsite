"use client";

import { Parallax } from "@/app/components/common/animations/parallax";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { GlobeGraphic } from "./globe-graphic";
import "./style.scss";

// New design (from the "rotating globe" file): the spinning wireframe globe
// on a light grey, dotted ground, with the copy on a translucent white bar
// along the bottom that blurs the globe's lower half. Heading + button on the
// left, the paragraph on the right under a brand-gradient hairline. Set to
// false to return to the image + card layout (the block's Storyblok image).
const GLOBE_LAYOUT = true;

export default function Join() {

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const barRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // The bar opens (hairline first, then it grows down) the first time the
  // block scrolls into view. Watches the scene, not the bar: the closed bar
  // is clipped to 1px, which the browser treats as its visible area. Re-run
  // once the block's content has loaded (no scene on the first render).
  const hasBlok = Boolean(blok);
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpen(true);
          observer.disconnect();
        }
      },
      // Fires once the scene's top passes 75% of the way down the screen,
      // whatever the screen height.
      { rootMargin: "0px 0px -25% 0px" }
    );
    observer.observe(scene);
    return () => observer.disconnect();
  }, [hasBlok]);

  if (!blok) return null

  if (GLOBE_LAYOUT) {
    return (
      <section
        className={open ? "about-join about-join--globe is-open" : "about-join about-join--globe"}
        {...storyblokEditable(blok)}
      >
        <div ref={sceneRef} className="about-join__scene">
          <div className="about-join__dots" aria-hidden />
          <GlobeGraphic className="about-join__globe" anchorRef={barRef} />
          <div ref={barRef} className="about-join__bar">
            <span className="about-join__bar-line" aria-hidden />
            <div className="about-join__bar-inner layout-grid">
              <div className="about-join__bar-main">
                <TitleBlok eyebrow={blok.eyebrow} title={blok.title} buttons={blok.buttons} />
              </div>
              <div className="about-join__bar-aside">
                <span className="about-join__bar-rule" aria-hidden />
                {blok.text && <p>{blok.text}</p>}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="about-join" {...storyblokEditable(blok)}>
      <div className="layout-grid-large">
        <div className="about-join__media">
          <Parallax>
            <Image
              loader={storyblokLoader}
              src={blok.image.filename}
              alt="join us"
              width={700}
              height={800}
            />
          </Parallax>
        </div>
        <div className="about-join__content layout-grid-inner">
          <div className="layout-block">
            <Label>{blok.eyebrow}</Label>
            <TitleBlok
              title={blok.title}
              text={blok.text}
              buttons={blok.buttons}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
