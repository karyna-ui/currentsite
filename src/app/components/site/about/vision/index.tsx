"use client";
// import { Parallax } from "@/app/components/common/animations/parallax";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import { useRef } from "react";
import "./style.scss";

import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokEditable } from '@storyblok/js';


export function Vision() {
  const elementRef = useRef<HTMLDivElement>(null);
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null
  // const isDesktop = useBreakpoints(960);

  /*
  useEffect(() => {
    if (!elementRef.current) return;
    if (!isDesktop) return;

    const g = gsap.to(elementRef.current, {
      scrollTrigger: {
        trigger: elementRef.current,
        start: "0% 20%",
        end: "+600vw",
        scrub: true,
        pin: true,
      },
    });

    return () => {
      g.revert();
      g.kill();
    };
  }, [isDesktop]);
  */

  return (
    <section className="about-vision" {...storyblokEditable(blok)}>
      <div ref={elementRef} className="gl-helper">
        <div className="gl-image">
          <Image
            loader={storyblokLoader}
            src={blok.image.filename}
            alt="Hero image"
            width={1024}
            height={1024}
          />
        </div>
      </div>
      <Squares top />
      <div className="about-vision__wrapper layout-grid">
        <div className="about-vision__wrapper--media"></div>
        <div className="about-vision__wrapper--bar border-gray"></div>
        <div className="about-vision__wrapper--content">
          <TitleBlok
            eyebrow={blok.eyebrow}
            title={blok.title}
            text={blok.text}
          />
        </div>
      </div>
    </section>
  );
}
