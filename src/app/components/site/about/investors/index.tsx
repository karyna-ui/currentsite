"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Label } from "@/app/components/globals/label";
import { Marquee } from "@/app/components/globals/marquee";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import "./style.scss";

const svgs = [
  "/images/svgs/investors/lightspeed.svg",
  "/images/svgs/investors/polychain.svg",
  "/images/svgs/investors/variant.svg",
  "/images/svgs/investors/ch1.svg",
  "/images/svgs/investors/samsung-next.svg",
  "/images/svgs/investors/bankless.svg",
  "/images/svgs/investors/ok-ventures.svg",
];

export default function Investors() {
  return (
    <section className="about-investors">
      <div className="layout-grid">
        <div className="about-investors__content layout-block">
          <Label contrast>Investors</Label>
          <p className="t-h2">
            <LetterReveal trigger>
              <span>
                We proudly count <u>leading investors</u> among our biggest
                believers.
              </span>
            </LetterReveal>
          </p>
        </div>
      </div>
      <div className="about-investors__marquee">
        <Marquee repeat={2}>
          {svgs.map((svg, i) => (
            <VectorGraphic className="svg-fill" svg={svg} key={i} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
