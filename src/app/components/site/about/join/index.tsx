"use client";

import { Parallax } from "@/app/components/common/animations/parallax";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Label } from "@/app/components/globals/label";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import "./style.scss";

type JoinProps = {
  blok: Blok;
};

export default function Join({ blok }: JoinProps) {
  return (
    <section className="about-join">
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
