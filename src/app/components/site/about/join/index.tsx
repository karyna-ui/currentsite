"use client";

import { TitleBlok } from "@/app/components/common/title-blok";
import { Label } from "@/app/components/globals/label";
import "./style.scss";
import { Blok } from "@/libs/types/const";
import Image from "next/image";

type JoinProps = {
  blok: Blok
}

export default function Join({ blok } : JoinProps) {
  return (
    <section className="about-join layout-grid-large">
      <div className="about-join__media">
        <Image
          src={blok.image.filename}
          alt="join us"
          width={700}
          height={800}
        />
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
    </section>
  );
}
