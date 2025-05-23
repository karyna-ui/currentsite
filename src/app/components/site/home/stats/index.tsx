"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { Parallax } from "@/app/components/common/animations/parallax";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import StoryblokMedia from "@/app/components/globals/storyblok-media";
import { useTheme } from "@/hooks/ThemeProvider";
import { Blok, ButtonType } from "@/libs/types/const";
import "./style.scss";

type HomeStatsProps = {
  blok: Blok;
};

export function HomeStats({ blok }: HomeStatsProps) {
  const { theme } = useTheme();

  return (
    <section className="home-stats">
      <div className="layout-grid-large">
        <Squares bottom />

        <div
          data-gsap={JSON.stringify({ x: 0, y: "10%" })}
          className="home-stats__media"
        >
          <Parallax>
            <div
              className="home-stats__media__image"
              style={{
                backgroundImage: `url(${blok.image[0].image.filename})`,
              }}
            />
          </Parallax>
          <div className="home-stats__media__content">
            <p className="h1">{blok.title}</p>
            <Button
              label={blok.button[0].link[0].text}
              href={blok.button[0].link[0].url}
              type={ButtonType[blok.button[0].type as keyof typeof ButtonType]}
            />
          </div>
        </div>

        <div className="home-stats__list">
          {blok.cards.map((card: Blok, i: number) => (
            <ContentReveal trigger key={i}>
              <div
                data-gsap={JSON.stringify({ x: 0, y: "30%" })}
                className="home-stats__list--item layout-grid-inner border-gray"
              >
                <div className="home-stats__list--item--content">
                  <p className="t-h3 variable">{card.title}</p>
                  <p className="p-n variable">{card.text}</p>
                </div>
                <div className="home-stats__list--item--image">
                  <div>
                    <StoryblokMedia blok={card[`media_${theme}`][0]} />
                  </div>
                </div>
              </div>
            </ContentReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
