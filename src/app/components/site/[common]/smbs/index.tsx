"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import "./style.scss";
import { storyblokLoader } from "@/libs/storyblokLoader";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";

type SmbProps = {
  blok: Blok;
};

export default function SMBs({ blok }: SmbProps) {
  return (
    <section className="smbs" id="smbs">
      <div className="layout-block">
        <Squares top />
        <TitleBlok
          centered
          eyebrow={blok.eyebrow}
          title={blok.title}
          text={blok.text}
          buttons={blok.buttons}
        />
      </div>
      <div className="smbs__wrapper layout-grid border-gray">
        {blok.items?.map((item: Blok, index: number) => (
          <ContentReveal trigger key={index} stagger={index * 0.5}>
            <div className="border-gray">
              <div className="media">
                {/* need to use regular img tag for svg icons */}
                <img
                  src={item.image.filename}
                  alt={item.text}
                  width={96}
                  height={96}
                />
              </div>
              <p className="p-m">{item.text}</p>
            </div>
          </ContentReveal>
        ))}
      </div>
    </section>
  );
}
