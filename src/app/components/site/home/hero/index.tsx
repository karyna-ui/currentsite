"use client";
import ButtonRender from "@/app/components/globals/button-render";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { type CSSProperties, Fragment, useRef } from "react";
import { HeroGraphic } from "./graphic";
import "./style.scss";

const CHAR_STAGGER = 0.028;
const CHAR_DURATION = 0.72;
const START_DELAY = 0.08;

// TEMPORARY local preview of the new headline. Overrides the Storyblok
// `title_lines` until the copy is updated there; set to null (or delete) once
// Storyblok reads "Access The Global" / "Compute Grid".
const PREVIEW_TITLE_LINES: string[] | null = ["Access The Global", "Compute Grid"];

// TEMPORARY local preview of the new subcopy. Overrides the Storyblok `text`
// field; set to null (or delete) once the copy is updated there.
const PREVIEW_TEXT: string | null =
  "Hyperbolic gives 250,000+ builders access to global GPU compute, with flexible capacity and one platform to manage clusters, orchestrate workloads, and scale to production.";

// Title lines come from Storyblok; scramble-text lines use their second item,
// matching the previous hero.
function lineText(item: Blok): string {
  if (item.component === "scramble-text") return item.text_items?.[1]?.text ?? "";
  return item.text ?? "";
}

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  const lines: string[] =
    PREVIEW_TITLE_LINES ?? (blok.title_lines ?? []).map(lineText).filter(Boolean);
  const charCount = lines.reduce((n, l) => n + l.replace(/\s/g, "").length, 0);
  // Subcopy + CTAs fade up just as the last headline character lands.
  const fadeDelay = Math.max(
    0.3,
    START_DELAY + (charCount - 1) * CHAR_STAGGER + CHAR_DURATION - 0.25
  );

  let charIndex = 0;
  // Each CMS line is its own line; words stay unbroken so the headline can
  // still wrap between words on narrow screens.
  const renderLine = (line: string) =>
    line.split(/\s+/).map((word, w) => (
      <Fragment key={w}>
        {w > 0 && " "}
        <span className="home-hero__word">
          {Array.from(word).map((ch, c) => (
            <span className="home-hero__char-mask" key={c}>
              <span
                className="home-hero__char"
                style={
                  {
                    "--char-delay": `${START_DELAY + charIndex++ * CHAR_STAGGER}s`,
                  } as CSSProperties
                }
              >
                {ch}
              </span>
            </span>
          ))}
        </span>
      </Fragment>
    ));

  return (
    <section ref={heroRef} className="home-hero" {...storyblokEditable(blok)}>
      <HeroGraphic
        heroRef={heroRef}
        contentRef={contentRef}
        titleRef={titleRef}
        textRef={textRef}
      />

      <div
        ref={contentRef}
        className="home-hero__content layout-grid"
        style={{ "--fade-delay": `${fadeDelay}s` } as CSSProperties}
      >
        <h1 ref={titleRef} className="home-hero__title" aria-label={lines.join(" ")}>
          {lines.map((line, i) => (
            <span className="home-hero__line" key={i} aria-hidden>
              {renderLine(line)}
            </span>
          ))}
        </h1>
        <div className="home-hero__body">
          <p ref={textRef} className="home-hero__text home-hero__fade-up">
            {PREVIEW_TEXT ?? blok.text}
          </p>
          <div className="home-hero__actions home-hero__fade-up">
            <ButtonRender buttons={blok.buttons} />
          </div>
        </div>
      </div>
    </section>
  );
}
