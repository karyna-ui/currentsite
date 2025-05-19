"use client";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { GLBackground } from "@/app/components/three/background";
import { GLPixelReveal } from "@/app/components/three/pixel-reveal";
import { useLenis } from "@/libs/lenis";
import { Blok, ButtonType } from "@/libs/types/const";
import gsap from "gsap/all";
import { useRef } from "react";
import { Link } from "@/app/components/globals/link";
import "./style.scss";

interface InferenceHeroProps {
  blok: Blok;
}

export function InferenceHero({ blok }: InferenceHeroProps) {
  // const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLenis(({ scroll }) => {
    const $span = titleRef.current?.querySelector(".line:last-child");
    if ($span) gsap.set($span, { x: -scroll / 10 });
  });

  /*
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % blok.title_lines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [blok.title_lines.length]);

  */

  return (
    <section className="inference-hero">
      <GLBackground />

      <GLPixelReveal
        className="gl-image--left"
        options={{
          texture: blok.image_left.filename,
          contain: true,
        }}
      />

      <div className="inference-hero__wrapper layout-grid">
        <Squares bottom />
        <h1
          ref={titleRef}
          className="display inference-hero__title layout-grid-inner"
        >
          {blok.title_lines.map((item: Blok, i: number) => (
            <span key={i}>{item.text}</span>
          ))}
        </h1>
        <div className="inference-hero__content">
          <div>
            <p className="p-m">
              Start in minutes with low-latency, pay-as-you-go serverless
              inference.
            </p>
            <div className="flex gap-4 items-center">            
              {blok.buttons?.map((item: Blok, index: number) => {
                if (item.type === "link") {
                  return (
                    <Link key={index} href={item.link[0].url.url}>
                      {item.link[0].text}
                    </Link>
                  );
                }
                return (
                  <Button
                    key={index}
                    href={item.link[0].url.url}
                    label={item.link[0].text}
                    type={ButtonType[item.type as keyof typeof ButtonType]}
                  />
                );
              })}
           
            </div>
          </div>
        </div>
        <GLPixelReveal
          className="gl-image--right"
          options={{
            texture: blok.image_right.filename,
            contain: true,
          }}
        />
      </div>
    </section>
  );
}
