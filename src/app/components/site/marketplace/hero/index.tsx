"use client";
import ButtonRender from "@/app/components/globals/button-render";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { type CSSProperties, Fragment, useRef } from "react";
import { GpuHeroGraphic } from "./graphic";
import "./style.scss";

const CHAR_STAGGER = 0.028;
const CHAR_DURATION = 0.72;
const START_DELAY = 0.08;

// Title lines come from Storyblok and are set as one centred headline;
// scramble-text lines use their first item.
function lineText(item: Blok): string {
  if (item.component === "scramble-text") return item.text_items?.[0]?.text ?? "";
  return item.text ?? "";
}

export function MarketplaceHero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  const title = ((blok.title_lines ?? []) as Blok[]).map(lineText).filter(Boolean).join(" ");
  const paragraphs = String(blok.text ?? "")
    .split(/\n{2,}/)
    .filter(Boolean);
  const charCount = title.replace(/\s/g, "").length;
  // Subcopy + CTAs fade up just as the last headline character lands.
  const fadeDelay = Math.max(
    0.3,
    START_DELAY + (charCount - 1) * CHAR_STAGGER + CHAR_DURATION - 0.25
  );

  let charIndex = 0;

  return (
    <section ref={heroRef} className="marketplace-hero" {...storyblokEditable(blok)}>
      <GpuHeroGraphic
        heroRef={heroRef}
        contentRef={contentRef}
        titleRef={titleRef}
        textRef={textRef}
      />
      {/* Soft fade behind the copy so the line work doesn't show through the
          gaps between headline, subcopy and buttons. */}
      <div className="marketplace-hero__text-fade" aria-hidden />

      <div
        ref={contentRef}
        className="marketplace-hero__content"
        style={{ "--fade-delay": `${fadeDelay}s` } as CSSProperties}
      >
        {blok.eyebrow && (
          <p className="marketplace-hero__eyebrow marketplace-hero__fade-up--early">
            {blok.eyebrow}
          </p>
        )}
        <h1 ref={titleRef} className="marketplace-hero__title" aria-label={title}>
          <span aria-hidden>
            {title.split(/\s+/).map((word, w) => (
              <Fragment key={w}>
                {w > 0 && " "}
                <span className="marketplace-hero__word">
                  {Array.from(word).map((ch, c) => (
                    <span className="marketplace-hero__char-mask" key={c}>
                      <span
                        className="marketplace-hero__char"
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
            ))}
          </span>
        </h1>
        <div ref={textRef} className="marketplace-hero__text marketplace-hero__fade-up">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="marketplace-hero__actions marketplace-hero__fade-up">
          <ButtonRender buttons={blok.buttons} small />
        </div>
      </div>
    </section>
  );
}
