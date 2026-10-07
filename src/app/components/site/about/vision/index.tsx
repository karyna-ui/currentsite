"use client";
// import { Parallax } from "@/app/components/common/animations/parallax";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
// import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import { useRef } from "react";
import "./style.scss";

import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokEditable } from '@storyblok/js';


// TEMPORARY: local artwork until it is uploaded to Storyblok. It's framed, so
// it sits whole in the left columns rather than bleeding off the page edge
// like the CMS image (restore the gl-helper block below to go back).
const VISION_ART = { src: "/images/about/vision-golden-torus.png", width: 606, height: 626 };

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
      {/* CMS image, restore with the storyblokLoader import:
          <Image loader={storyblokLoader} src={blok.image.filename}
            alt="Hero image" width={1024} height={1024} /> */}
      <div ref={elementRef} className="gl-helper">
        <div className="gl-image">
          <Image
            className="about-vision__art"
            src={VISION_ART.src}
            alt=""
            width={VISION_ART.width}
            height={VISION_ART.height}
            sizes="(min-width: 960px) 45vw, 100vw"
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
