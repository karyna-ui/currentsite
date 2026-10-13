"use client";

import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

// Renders a heading where any segment the editor wraps in asterisks is shown
// in the accent colour — e.g. "What teams *build on Hyperbolic*". Keeping the
// marker in the CMS string means which words are highlighted stays an
// editorial decision rather than something baked into this component.
function renderAccentTitle(title: string) {
  return title
    .split(/\*(.+?)\*/g)
    .map((part, i) =>
      i % 2 === 1 ? (
        <span className="useCases__accent" key={i}>
          {part}
        </span>
      ) : (
        part
      )
    );
}

export function UseCases() {
  const context = useStoryblokContext();
  const blok = context?.blok as Blok | undefined;

  if (!blok) return null;

  const items = (blok.items ?? []) as Blok[];

  // Prefer explicit split fields if they are ever added to the schema;
  // otherwise fall back to the inline asterisk marker in `title`.
  const hasSplitTitle = Boolean(blok.title_pre || blok.title_accent);

  return (
    <section className="useCases" {...storyblokEditable(blok)}>
      <div className="useCases__background" />
      <Squares top bottom />
      <div className="layout-grid">
        <div className="useCases__media" aria-hidden>
          <img src="/images/home/use-cases-curve-hd.png" alt="" width={1192} height={1296} loading="lazy" decoding="async" />
        </div>

        <div className="useCases__inner">
          <div className="useCases__header">
            {blok.eyebrow && <Label>{blok.eyebrow}</Label>}
            <h2 className="useCases__title t-h2">
              {hasSplitTitle ? (
                <>
                  {blok.title_pre}
                  {blok.title_accent && (
                    <span className="useCases__accent">
                      {blok.title_accent}
                    </span>
                  )}
                  {blok.title_post}
                </>
              ) : (
                renderAccentTitle(String(blok.title ?? ""))
              )}
            </h2>
          </div>

          <div className="useCases__grid">
            {items.map((item, i) => (
              <div className="useCases__item" key={item._uid}>
                <Label readonly className="useCases__itemNumber">
                  {String(i + 1).padStart(2, "0")}
                </Label>
                <h3 className="useCases__itemTitle">{item.title}</h3>
                <p className="useCases__itemDesc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
