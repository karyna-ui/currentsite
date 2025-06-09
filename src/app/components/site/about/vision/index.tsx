"use client";
import { Parallax } from "@/app/components/common/animations/parallax";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { storyblokLoader } from "@/libs/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import { useRef } from "react";
import "./style.scss";

type VisionProps = {
  blok: Blok;
};

export function Vision({ blok }: VisionProps) {
  const elementRef = useRef<HTMLDivElement>(null);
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
    <section className="about-vision">
      <div ref={elementRef} className="gl-helper">
        <Parallax>
          <div className="gl-image">
            <Image
              loader={storyblokLoader}
              src={blok.image.filename.replace("https://a", "https://a2")}
              alt="Hero image"
              width={1024}
              height={1024}
            />
          </div>
        </Parallax>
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
