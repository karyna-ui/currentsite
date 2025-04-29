"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { IconLink } from "@/app/components/common/icon-link";
import { Marquee } from "@/app/components/globals/marquee";
import Image from "next/image";
import type { Blok } from "@/libs/types/const";
import "./style.scss";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { StoryblokAsset } from "@/libs/types/const";

const logos = [
  {
    src: "/images/logos/google.png",
    alt: "Google",
  },
  {
    src: "/images/logos/hugging-face.png",
    alt: "Hugging Face",
  },
  {
    src: "/images/logos/vercel.png",
    alt: "Vercel",
  },
  {
    src: "/images/logos/quora.png",
    alt: "Quora",
  },
  {
    src: "/images/logos/coinbase.png",
    alt: "Coinbase",
  },
  {
    src: "/images/logos/openrouter.png",
    alt: "OpenRouter",
  },
  {
    src: "/images/logos/berkeley.png",
    alt: "Berkeley",
  },
  {
    src: "/images/logos/black-forest.png",
    alt: "Black Forest Labs",
  },
];

export function HomeFeatures({ blok } : { blok: Blok }) {
  return (
    <section className="home-features">
      <div className="home-features__marquee">
        {blok?.logos && [...Array(2)].map((_, i) => (
          <Marquee key={i} repeat={4} reverse={i === 1}>
            {(blok?.logos as StoryblokAsset[])?.map((logo, index) => (
              <span key={index} className="home-features__marquee--item">
                <Image
                  src={logo.filename}
                  alt={logo.alt ?? "logo"}
                  width={200}
                  height={100}
                  priority
                />
              </span>
            ))}
          </Marquee>
        ))}
      </div>
      <div className="home-features__content">
        <div className="layout-grid">
          <LetterReveal>
            {blok?.text && <StoryblokRichText content={blok.text}/>}
          </LetterReveal>
        </div>
      </div>
      <div className="home-features__links layout-grid">
        {blok.links?.map((item: Blok) => (
          <IconLink blok={item} key={item._uid} />
        ))}
      </div>
    </section>
  );
}

