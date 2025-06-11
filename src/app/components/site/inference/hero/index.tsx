"use client";
import Squares from "@/app/components/common/utils/squares";
import ButtonRender from "@/app/components/globals/button-render";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { GLBackground } from "@/app/components/three/background";
import { useLenis } from "@/libs/lenis";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import gsap from "gsap/all";
import Image from "next/image";
import { useRef } from "react";
import "./style.scss";

export function InferenceHero() {
  // const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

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

  if (!blok) return null

  return (
    <section className="inference-hero" {...storyblokEditable(blok)}>
      <GLBackground />

      <div className="gl-image gl-image--left">
        <Image
          loader={storyblokLoader}
          src={blok.image_left.filename.replace("https://a", "https://a2")}
          alt="Hero image"
          width={1024}
          height={1024}
        />
      </div>

      <GlitchyLabels
        content={[
          "one click model hosting",
          "serverless",
          "lastest models",
          "dedicated hosting",
          "Open AICompatible",
        ]}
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
              <ButtonRender buttons={blok.buttons} />
            </div>
          </div>
        </div>

        <div className="gl-image gl-image--right">
          <Image
            loader={storyblokLoader}
            src={blok.image_right.filename.replace("https://a", "https://a2")}
            alt="Hero image"
            width={1024}
            height={1024}
          />
        </div>
      </div>
    </section>
  );
}
