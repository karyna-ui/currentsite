"use client";
import { ScrambleText } from "@/app/components/common/animations/scramble-text";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { GLImage } from "@/app/components/three/image";
import { ButtonType } from "@/libs/types/const";
import { useEffect, useState } from "react";
import "./style.scss";

const WordsArray = ["[Accessible]", "[Affordable]", "[Scalable]"];

export function HomeHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % WordsArray.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="home-hero">
      <GLImage options={{ texture: "/textures/placeholder.png" }} />
      <div className="layout-grid">
        <Squares bottom />
        <h1 className="display home-hero__title layout-grid-inner">
          <span>the</span>
          <span key={index}>
            <ScrambleText>
              <span>{WordsArray[index]}</span>
            </ScrambleText>
          </span>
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
