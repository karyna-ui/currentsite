"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Label } from "@/app/components/globals/label";
import { Marquee } from "@/app/components/globals/marquee";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { Blok } from "@/libs/types/const";
import "./style.scss";

type InvestorsProps = {
  blok: Blok;
};

export default function Investors({ blok }: InvestorsProps) {
  return (
    <section className="about-investors">
      <div className="layout-grid">
        <div className="about-investors__content layout-block">
          <Label contrast>{blok.eyebrow}</Label>
          <div className="t-h2">
            <LetterReveal trigger>
              <span>
                <StoryblokRichText blok={blok.title} />
              </span>
            </LetterReveal>
          </div>
        </div>
      </div>
      <div className="about-investors__marquee">
        <Marquee repeat={2}>
          {blok.logos?.map((logo: Blok, i: number) => (
            <VectorGraphic className="svg-fill" svg={logo.filename} key={i} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
