"use client";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { ButtonType } from "@/libs/types/const";
import "./style.scss";
export function HomeHero() {
  return (
    <section className="home-hero">
      <div className="layout-grid">
        <Squares bottom />
        <h1 className="display home-hero__title layout-grid-inner">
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
    </section>
  );
}
