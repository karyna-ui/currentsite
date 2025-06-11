"use client"
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import StoryblokMedia from "@/app/components/globals/storyblok-media";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import "./style.scss";

export function HomeServices() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null
  return (
    <section className="home-services" {...storyblokEditable(blok)}>
      <div className="layout-block">
        <Squares top />
        <TitleBlok
          centered
          eyebrow={blok.eyebrow}
          title={blok.title}
          text={blok.text}
          buttons={blok.buttons}
        />
      </div>
      <div className="home-services__content layout-grid">
        {blok.cards.map((card: Blok, i: number) => (
          <div className="service-card" key={i}>
            <div className="service-card__content layout-grid-inner">
              <ContentReveal trigger>
                <div className="service-card__content--image">
                  <StoryblokMedia blok={card.media_dark[0]} />
                </div>
              </ContentReveal>
              <div className="service-card__content--text">
                <p className="t-h3">
                  <LetterReveal trigger>
                    <span>{card.title}</span>
                  </LetterReveal>
                </p>
                <p className="p-s">
                  <ContentReveal trigger>
                    <span>{card.text}</span>
                  </ContentReveal>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
