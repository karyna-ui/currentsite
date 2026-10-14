"use client";
import Squares from "@/app/components/common/utils/squares";
import ButtonRender from "@/app/components/globals/button-render";
import GlitchyLabels from "@/app/components/globals/glitchy-labels";
import { GLBackground } from "@/app/components/three/background";
import { useLenis } from "@/libs/lenis";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import gsap from "gsap/all";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CrownGraphic } from "../../about/vision/crown-graphic";
import "./style.scss";

// New design (from the "gpu footer" file): a full-screen hero with the
// headline centred at the top, the spinning wire crown below it (drag to
// spin) and a frosted panel along the bottom holding the intro line and the
// buttons. Set to false to return to the previous hero.
const CROWN_HERO = true;

// TEMPORARY local override of the headline until the Storyblok title lines
// read "State-of-the-art AI Models" (then set to null or delete).
const PREVIEW_TITLE: string | null = "State-of-the-art AI Models";

// The CMS stores the headline as display lines ("State-" / "of-the-art" /
// "ai models"); the bar sets it as running text, so rejoin them (no space
// after a line ending in a hyphen).
function joinTitleLines(lines: Blok[] = []): string {
  return lines.reduce((acc: string, line: Blok) => {
    const text = String(line.text ?? "").trim();
    if (!text) return acc;
    if (!acc) return text;
    return acc.endsWith("-") ? acc + text : `${acc} ${text}`;
  }, "");
}

export function InferenceHero() {
  // const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  useLenis(({ scroll }) => {
    if (CROWN_HERO) return;
    const $span = titleRef.current?.querySelector(".line:last-child");
    if ($span) gsap.set($span, { x: -scroll / 10 });
  });

  // Staged reveal, as in the design: the crown draws in first, then the
  // headline rises and the panel opens with the copy.
  useEffect(() => {
    if (!CROWN_HERO) return;
    const id = window.setTimeout(() => setOpen(true), 700);
    return () => window.clearTimeout(id);
  }, []);

  if (blok && CROWN_HERO) {
    return (
      <section
        className={open ? "inference-hero-crown is-open" : "inference-hero-crown"}
        {...storyblokEditable(blok)}
      >
        <div className="inference-hero-crown__dots" aria-hidden />
        <h1 className="inference-hero-crown__title">
          {/* Words never break at their hyphens ("State-of-the-art"). */}
          {(PREVIEW_TITLE ?? joinTitleLines(blok.title_lines))
            .split(" ")
            .map((word, i) => (
              <span className="inference-hero-crown__word" key={i}>
                {i > 0 && " "}
                {word}
              </span>
            ))}
        </h1>
        <div className="inference-hero-crown__stage">
          <CrownGraphic className="inference-hero-crown__crown" />
        </div>
        <div className="inference-hero-crown__panel">
          {blok.text && <p>{blok.text}</p>}
          <div className="inference-hero-crown__actions">
            <ButtonRender buttons={blok.buttons} />
          </div>
        </div>
      </section>
    );
  }

  /*
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % blok.title_lines.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [blok.title_lines.length]);

  */

  if (!blok) return null

  return (
    <section className="inference-hero" {...storyblokEditable(blok)}>
      <GLBackground />

      <div className="gl-image gl-image--left">
        <Image
          loader={storyblokLoader}
          src={blok.image_left.filename.replace("https://a", "https://a2")}
          alt="Hero image"
          width={1024}
          height={1024}
        />
      </div>

      <GlitchyLabels
        content={[
          "one click model hosting",
          "serverless",
          "lastest models",
          "dedicated hosting",
          "Open AICompatible",
        ]}
      />

      <div className="inference-hero__wrapper layout-grid">
        <Squares bottom />
        <h1
          ref={titleRef}
          className="display inference-hero__title layout-grid-inner"
        >
          {blok.title_lines.map((item: Blok, i: number) => (
            <span key={i}>{item.text}</span>
          ))}
        </h1>
        <div className="inference-hero__content">
          <div>
            <p className="p-m">
              Start in minutes with low-latency, pay-as-you-go serverless
              inference.
            </p>
            <div className="flex gap-4 items-center">
              <ButtonRender buttons={blok.buttons} />
            </div>
          </div>
        </div>

        <div className="gl-image gl-image--right">
          <Image
            loader={storyblokLoader}
            src={blok.image_right.filename.replace("https://a", "https://a2")}
            alt="Hero image"
            width={1024}
            height={1024}
          />
        </div>
      </div>
    </section>
  );
}
