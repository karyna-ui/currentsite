"use client";
import ButtonRender from "@/app/components/globals/button-render";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { type CSSProperties, Fragment, type ReactNode, useRef } from "react";
import { AboutHeroGraphic } from "./graphic";
import "./style.scss";

const CHAR_STAGGER = 0.028;
const CHAR_DURATION = 0.72;
const START_DELAY = 0.08;

// Scramble-text lines use their first item.
function lineText(item: Blok): string {
  if (item.component === "scramble-text") return item.text_items?.[0]?.text ?? "";
  return item.text ?? "";
}

// Per-letter slide-up spans for the headline.
function kinetic(text: string, nextIndex: () => number): ReactNode {
  return text.split(/\s+/).map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      <span className="about-hero__word">
        {Array.from(word).map((ch, c) => (
          <span className="about-hero__char-mask" key={c}>
            <span
              className="about-hero__char"
              style={
                { "--char-delay": `${START_DELAY + nextIndex() * CHAR_STAGGER}s` } as CSSProperties
              }
            >
              {ch}
            </span>
          </span>
        ))}
      </span>
    </Fragment>
  ));
}

// The closing sentence of the subcopy is set in the primary colour.
function subcopy(text: string): ReactNode {
  const m = text.trim().match(/^(.*[.!?])\s+([^.!?]+[.!?]?)$/);
  if (!m) return text;
  return (
    <>
      {m[1]} <strong>{m[2]}</strong>
    </>
  );
}

// About hero: left-aligned headline over the line artwork, its last title
// line ("For All") set past the vertical line, and the subcopy below the
// horizontal line. Positions are fitted to the artwork in graphic.tsx.
export function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tailRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  const lines = ((blok.title_lines ?? []) as Blok[]).map(lineText).filter(Boolean);
  const tailText = lines.length > 1 ? lines[lines.length - 1] : "";
  const headText = (tailText ? lines.slice(0, -1) : lines).join(" ");
  const fullTitle = lines.join(" ");

  let charIndex = 0;
  const nextIndex = () => charIndex++;
  const head = kinetic(headText, nextIndex);
  // Subcopy and "For All" fade up just as the last headline letter lands.
  const fadeDelay = Math.max(0.3, START_DELAY + (charIndex - 1) * CHAR_STAGGER + CHAR_DURATION - 0.25);
  const fadeStyle = { "--fade-delay": `${fadeDelay}s` } as CSSProperties;

  return (
    <section ref={heroRef} className="about-hero" {...storyblokEditable(blok)}>
      <AboutHeroGraphic
        heroRef={heroRef}
        contentRef={contentRef}
        titleRef={titleRef}
        tailRef={tailRef}
        subRef={subRef}
      />

      <div ref={contentRef} className="about-hero__content">
        <h1 className="about-hero__headline" aria-label={fullTitle}>
          <span ref={titleRef} className="about-hero__title" aria-hidden>
            {head}
          </span>
          {tailText && (
            <span
              ref={tailRef}
              className="about-hero__tail about-hero__fade-up"
              style={fadeStyle}
              aria-hidden
            >
              {tailText}
            </span>
          )}
        </h1>
      </div>

      <div ref={subRef} className="about-hero__sub about-hero__fade-up" style={fadeStyle}>
        {blok.text && <p>{subcopy(String(blok.text))}</p>}
        {blok.buttons?.length > 0 && (
          <div className="about-hero__actions">
            <ButtonRender buttons={blok.buttons} small />
          </div>
        )}
      </div>
    </section>
  );
}
