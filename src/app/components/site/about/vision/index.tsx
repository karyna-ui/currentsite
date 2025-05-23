"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { GLPixelReveal } from "@/app/components/three/pixel-reveal";
import { Blok } from "@/libs/types/const";
import "./style.scss";

type VisionProps = {
  blok: Blok;
};

export function Vision({ blok }: VisionProps) {
  return (
    <section className="about-vision">
      <GLPixelReveal
        options={{
          texture: blok.image.filename.replace(
            "https://a-us.storyblok.com",
            "https://a2-us.storyblok.com"
          ),
        }}
      />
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
