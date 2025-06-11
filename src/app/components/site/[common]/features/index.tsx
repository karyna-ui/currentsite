"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { IconLink } from "@/app/components/common/icon-link";
import { Marquee } from "@/app/components/globals/marquee";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import type { Blok } from "@/libs/types/const";
import { StoryblokAsset } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import "./style.scss";

export function Features() {

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null

  return (
    <section className="home-features" {...storyblokEditable(blok)}>
      <div className="home-features__background" />
      <div className="home-features__marquee">
        {blok?.logos &&
          [...Array(2)].map((_, i) => (
            <Marquee key={i} repeat={4} reverse={i === 1}>
              {(blok?.logos as StoryblokAsset[])?.map((logo, index) => (
                <span key={index} className="home-features__marquee--item">
                  <Image
                    loader={storyblokLoader}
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
          <LetterReveal trigger>
            <div>{blok?.text && <StoryblokRichText blok={blok.text} />}</div>
          </LetterReveal>
        </div>
      </div>
      <div className="home-features__links">
        <div className="layout-grid">
          {blok.links?.map((item: Blok, i: number) => (
            <IconLink blok={item} key={item._uid} delay={i * 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
