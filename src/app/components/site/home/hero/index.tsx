"use client";
import { Button } from "@/app/components/globals/button";
import { Marquee } from "@/app/components/globals/marquee";
import { ButtonType } from "@/libs/types/const";
import "./style.scss";

export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="layout-grid">
        <h1 className="home-hero__title layout-grid-inner">
          <span>the</span>
          <span>[Accessible]</span>
          <span>Ai cloud</span>
        </h1>
        <div className="home-hero__content">
          <div>
            <p className="p-m">
              Join 165,000+ developers and researchers building with on-demand
              GPUs and running inference on the latest models.
            </p>
            <div className="flex gap-4">
              <Button label="Deploy GPUs" type={ButtonType.PURPLE} />
              <Button label="Run Inference" type={ButtonType.SECONDARY} />
            </div>
          </div>
        </div>
      </div>
      <Marquee>
        <h1>Lorem</h1>
        <h1>ipsum</h1>
        <h1>dolor</h1>
        <h1>sit</h1>
        <h1>amet</h1>
        <h1>consectetur</h1>
      </Marquee>
    </section>
  );
}
