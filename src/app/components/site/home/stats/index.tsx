"use client";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok, ButtonType } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { ThemedImage } from "@/app/components/common/themed-image";
import "./style.scss";

// New banner artwork from the design. The block's Storyblok `image` still holds
// the previous photo, so the design file is used directly until it's replaced
// there.
const BANNER = { src: "/images/home/infrastructure-banner-lines.webp", width: 2432, height: 736 };
const BANNER_DARK = { src: "/images/home/infrastructure-banner-lines-dark.webp", width: 2432, height: 736 };

export function HomeStats() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  if (!blok) return null;

  const button = blok.button?.[0];
  const link = button?.link?.[0];
  const cmsType = ButtonType[button?.type?.toUpperCase() as keyof typeof ButtonType];
  // "white" was chosen to sit on the old dark photo; on this light banner it
  // needs the primary CTA colour instead.
  const buttonType = !cmsType || cmsType === ButtonType.WHITE ? ButtonType.PURPLE : cmsType;
  const cards: Blok[] = blok.cards ?? [];

  return (
    <section className="home-stats" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <Squares bottom />

        <div className="home-stats__banner">
          <ThemedImage light={BANNER} dark={BANNER_DARK} sizes="(min-width: 800px) 1216px, 100vw" />
          <div className="home-stats__header">
            <h2 className="home-stats__title t-h2">{blok.title}</h2>
            {link?.text && (
              <Button label={link.text} href={link.url?.url} type={buttonType} small />
            )}
          </div>
        </div>

        <ul className="home-stats__list">
          {cards.map((card, i) => (
            <li key={card._uid ?? i} className="home-stats__item" {...storyblokEditable(card)}>
              <span className="home-stats__item__index" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="home-stats__item__title">{card.title}</p>
              <p className="home-stats__item__text">{card.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
