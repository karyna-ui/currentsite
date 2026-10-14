"use client";

import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import { Link } from "@/app/components/globals/link";
import { useTracking } from "@/libs/analytics/useTracking";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import type { Blok, StoryblokAsset } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import Image from "next/image";
import { ThemedImage } from "@/app/components/common/themed-image";
import "./style.scss";

// One artwork for the whole section, used until the block has an `image`
// asset in Storyblok.
const ART = { src: "/images/home/who-its-for-crown-panel-q95.webp", width: 1280, height: 1345 };
const ART_DARK = { src: "/images/home/who-its-for-crown-panel-dark.webp", width: 1280, height: 1345 };

export function WhoItsFor() {
  const { trackEvent } = useTracking();
  const context = useStoryblokContext();
  const blok = context?.blok as Blok | undefined;

  if (!blok) return null;

  const audiences = (blok.audiences ?? []) as Blok[];
  const image = blok.image as StoryblokAsset | undefined;

  return (
    <section className="whoItsFor" {...storyblokEditable(blok)}>
      <Squares top />
      <div className="layout-grid">
        <div className="whoItsFor__header">
          {blok.eyebrow && <Label>{blok.eyebrow}</Label>}
          <h2 className="whoItsFor__title t-h2">
            {blok.title_pre}
            {blok.title_accent && (
              <span className="whoItsFor__accent">{blok.title_accent}</span>
            )}
            {blok.title_post}
          </h2>
        </div>

        {/* Single artwork on the left, staying in view while the audience
            list scrolls past on the right. */}
        <div className="whoItsFor__art">
          {image?.filename ? (
            <Image
              loader={storyblokLoader}
              src={image.filename}
              alt={image.alt ?? ""}
              width={ART.width}
              height={ART.height}
              sizes="(min-width: 800px) 512px, 100vw"
            />
          ) : (
            <ThemedImage
              light={ART}
              dark={ART_DARK}
              sizes="(min-width: 800px) 512px, 100vw"
              // Served as exported: the optimizer's AVIF re-encode smeared the
              // hairline grey lines and paper texture.
              unoptimized
            />
          )}
        </div>

        <ul className="whoItsFor__list">
          {audiences.map((a) => (
            <li className="whoItsFor__row" key={a._uid} {...storyblokEditable(a)}>
              <Label readonly className="whoItsFor__rowLabel">
                {a.title}
              </Label>
              <h3 className="whoItsFor__rowSubtitle">{a.subtitle}</h3>
              <p className="whoItsFor__rowDesc">{a.description}</p>
              {a.cta_label && a.cta_url && (
                <div className="whoItsFor__cta">
                  <Link
                    href={a.cta_url}
                    onClick={() =>
                      trackEvent("ctaClick", {
                        cta_text: a.cta_label,
                        destination_url: a.cta_url,
                        cta_location: "text_link",
                      })
                    }
                  >
                    {a.cta_label}
                  </Link>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
