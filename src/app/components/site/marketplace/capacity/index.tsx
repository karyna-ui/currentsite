"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import ButtonRender from "@/app/components/globals/button-render";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import Image from "next/image";
import clsx from "clsx";
import "./style.scss";

export function MarketplaceCapacity() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  // Optional full-bleed image anchored to the bottom of the block.
  const imageSrc: string = blok.image?.filename || "";

  return (
    <section
      className={clsx("marketplace-capacity", {
        "marketplace-capacity--imaged": Boolean(imageSrc),
      })}
      {...storyblokEditable(blok)}
    >
      <div className="layout-block">
        <Squares top />
        <TitleBlok
          centered
          eyebrow={blok.eyebrow}
          title={blok.title}
          text={blok.text}
          buttons={blok.buttons}
        />

        {blok.cards?.length > 0 && (
        <div className="marketplace-capacity__content">
          {blok.cards?.map((card: Blok, i: number) => (
          <ContentReveal trigger key={i}>
            <div className="capacity-card">
              <div className="capacity-card__head">
                <Label contrast readonly>{String(i + 1).padStart(2, "0")}</Label>
                <p className="t-h3">
                  <LetterReveal trigger>
                    <span>{card.title}</span>
                  </LetterReveal>
                </p>
                <p className="p-s color-gray">{card.description}</p>
              </div>

              <dl className="capacity-card__specs">
                {[
                  { label: "Best for", value: card.best_for },
                  { label: "Commitment", value: card.commitment },
                  { label: "Pricing", value: card.pricing },
                ].map((spec, j) => (
                  <div className="capacity-card__spec border-gray" key={j}>
                    <Label readonly>{spec.label}</Label>
                    <dd className="p-s">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              {card.buttons?.length > 0 && (
                <div className="capacity-card__cta">
                  <ButtonRender buttons={card.buttons} small />
                </div>
              )}
            </div>
          </ContentReveal>
          ))}
        </div>
        )}
      </div>

      {imageSrc && (
        <div className="marketplace-capacity__image">
          {imageSrc.startsWith("http") ? (
            <Image
              loader={storyblokLoader}
              src={imageSrc}
              alt={blok.image?.alt || ""}
              width={2848}
              height={962}
              sizes="100vw"
            />
          ) : (
            // Local asset (e.g. /images/*.png)
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageSrc} alt={blok.image?.alt || ""} />
          )}
        </div>
      )}
    </section>
  );
}
