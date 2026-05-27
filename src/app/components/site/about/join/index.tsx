"use client";

import { Parallax } from "@/app/components/common/animations/parallax";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import "./style.scss";

export default function Join() {

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null

  return (
    <section className="about-join"  {...storyblokEditable(blok)}>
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
