"use client";
import gsap from "gsap";
import { CustomEase, RoughEase, SplitText } from "gsap/all";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";
import { useLayoutEffect } from "react";
import Tempus from "tempus";
import { ScrollTriggerConfig } from "./scroll-trigger";

export default function GSAP({ scrollTrigger = false }) {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrambleTextPlugin, CustomEase, RoughEase, SplitText);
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
