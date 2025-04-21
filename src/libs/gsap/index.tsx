"use client";
import Tempus from "tempus";
import gsap from "gsap";
import { useLayoutEffect } from "react";
import { ScrollTriggerConfig } from "./scroll-trigger";

export default function GSAP({ scrollTrigger = false }) {
  useLayoutEffect(() => {
    gsap.defaults({ ease: "none" });
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.remove(gsap.updateRoot);

    Tempus.add(
      (time: number) => {
        gsap.updateRoot(time / 1000);
      },
      {
        priority: 0,
      }
    );
  }, []);

  return scrollTrigger && <ScrollTriggerConfig />;
}
