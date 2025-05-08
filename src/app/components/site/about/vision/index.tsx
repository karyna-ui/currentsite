"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import "./style.scss";

export function Vision() {
  return (
    <section className="about-vision">
      <Squares top />
      <div className="about-vision__wrapper layout-grid">
        <div className="about-vision__wrapper--media"></div>
        <div className="about-vision__wrapper--bar"></div>
        <div className="about-vision__wrapper--content">
          <TitleBlok
            eyebrow="vision"
            title="Hyperbolic is building an AI cloud to democratize AI innovation and accelerate AI evolution."
            text="Our mission is to build the world's most accessible and comprehensive AI platform, empowering developers with affordable, seamless access to meet all their AI needs in one unified platform."
          />
        </div>
      </div>
    </section>
  );
}
