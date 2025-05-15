"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import "./style.scss";
import { Blok } from "@/libs/types/const";

type VisionProps = {
  blok: Blok
}

export function Vision({ blok } : VisionProps) {
  return (
    <section className="about-vision">
      <img src={blok.image.filename}/>
      <Squares top />
      <div className="about-vision__wrapper layout-grid">
        <div className="about-vision__wrapper--media"></div>
        <div className="about-vision__wrapper--bar"></div>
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
