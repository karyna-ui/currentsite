"use client";
import StoryblokMedia from "@/app/components/globals/storyblok-media";
import ButtonRender from "@/app/components/globals/button-render";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { useTheme } from "@/hooks/ThemeProvider";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok, StoryblokAsset } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import Image from "next/image";
import { ThemedImage } from "@/app/components/common/themed-image";
import "./style.scss";

type Art = { src: string; width: number; height: number; dark?: { src: string; width: number; height: number } };

// Fallback artwork, used until the block/card has media in Storyblok, with a
// dark-theme version of each.
const SECTION_ART: Art = {
  src: "/images/home/gpu-clusters-art.png",
  width: 919,
  height: 795,
  dark: { src: "/images/home/gpu-clusters-art-dark.png", width: 606, height: 525 },
};
const CARD_ART: Art[] = [
  {
    src: "/images/home/self-serve-art.png",
    width: 873,
    height: 707,
    dark: { src: "/images/home/self-serve-art-dark.png", width: 539, height: 435 },
  },
];

function ArtImage({ asset, fallback, sizes }: { asset?: StoryblokAsset; fallback: Art; sizes: string }) {
  if (asset?.filename) {
    return (
      <Image
        loader={storyblokLoader}
        src={asset.filename}
        alt={asset.alt ?? ""}
        width={fallback.width}
        height={fallback.height}
        sizes={sizes}
      />
    );
  }
  return <ThemedImage light={fallback} dark={fallback.dark} sizes={sizes} />;
}

// TEMPORARY local copy for the first card (now about Inference) until it's
// updated in Storyblok; delete once the CMS card matches. Buttons use the same
// shape as Storyblok's button-link bloks so ButtonRender styles them as usual.
const inferenceLink = (text: string, type: string) => ({
  component: "button-link",
  type,
  link: [
    {
      component: "link-blok",
      text,
      url: { url: "/inference", cached_url: "/inference", linktype: "url" },
    },
  ],
});

const PREVIEW_CARD_OVERRIDES: Record<number, Partial<Blok>> = {
  0: {
    eyebrow: "Inference",
    title: "Run Leading AI Models",
    text: "Build AI applications with leading models through an OpenAI-compatible API. Start generating without provisioning GPUs or managing model deployments, with token-based billing through your Hyperbolic account.",
    stats: [],
    buttons: [inferenceLink("Launch Inference", "PURPLE"), inferenceLink("Learn More", "link")],
  },
};

export function HomeCards() {
  const { theme } = useTheme();
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  const cards: Blok[] = blok.cards ?? [];

  return (
    <section className="home-cards-section" {...storyblokEditable(blok)}>
      <div className="home-cards-section__background" />

      <div className="layout-block">
        <Squares top bottom />
        <div className="home-cards__hero">
          <div className="layout-grid">
            <div className="home-cards__hero__content">
              <TitleBlok
                title={blok.title}
                eyebrow={blok.eyebrow}
                text={blok.text}
                buttons={blok.buttons}
              />
            </div>
            <div className="home-cards__hero__art">
              <ArtImage
                asset={blok.image as StoryblokAsset | undefined}
                fallback={SECTION_ART}
                sizes="(min-width: 800px) 455px, 90vw"
              />
            </div>
          </div>
        </div>

        <div className="home-cards">
          {cards.map((cmsCard, i) => {
            const card: Blok = { ...cmsCard, ...PREVIEW_CARD_OVERRIDES[i] };
            // A card image from Storyblok wins; the older animated videos are
            // replaced by the static artwork in this design, so they're skipped.
            const media = theme === "dark" ? card.media_dark?.[0] : card.media_light?.[0];
            const hasMedia = Boolean(media?.image?.filename);
            const fallback = CARD_ART[i % CARD_ART.length];

            return (
              <article
                key={card._uid ?? i}
                className="home-cards__item layout-grid"
                {...storyblokEditable(card)}
              >
                <div className="home-cards__item__media">
                  {hasMedia ? (
                    <StoryblokMedia blok={media} />
                  ) : (
                    <ArtImage fallback={fallback} sizes="(min-width: 800px) 432px, 90vw" />
                  )}
                </div>

                <div className="home-cards__item__text">
                  {(card.eyebrow || blok.eyebrow) && (
                    <span className="home-cards__eyebrow">{card.eyebrow || blok.eyebrow}</span>
                  )}
                  {/* Plain-text titles render as-is; a rich-text title can mark
                      its highlighted words bold to colour them. */}
                  <div className="home-cards__item__title">
                    {typeof card.title === "string" ? (
                      <h3>{card.title}</h3>
                    ) : (
                      <StoryblokRichText blok={card.title} />
                    )}
                  </div>
                  {card.text && <p className="home-cards__item__body">{card.text}</p>}
                  {card.buttons?.length > 0 && (
                    <div className="home-cards__item__actions">
                      <ButtonRender buttons={card.buttons} />
                    </div>
                  )}
                  {card.stats?.length > 0 && (
                    <dl className="home-cards__item__stats">
                      {card.stats.map((stat: { title: string; text: string }, s: number) => (
                        <div key={s}>
                          <dt>{stat.title}</dt>
                          <dd>{stat.text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
