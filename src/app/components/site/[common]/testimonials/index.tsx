"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Arrow } from "@/app/components/globals/svg/arrow";
import "./style.scss";

import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { useStep } from "usehooks-ts";

export function Testimonials() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const [current, helpers] = useStep(blok?.testimonials.length);

  const { goToNextStep, goToPrevStep, canGoToNextStep, canGoToPrevStep } =
    helpers;

  if (!blok) return null;

  return (
    <section className="home-testimonials" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <Squares top />
        <div className="home-testimonials__title">
          <TitleBlok
            centered
            eyebrow={blok?.eyebrow}
            title={blok?.title}
            small
          />
        </div>
      </div>
      <div className="layout-grid">
        <div className="home-testimonials__list">
          <div className="testimonial-card" key={current}>
            {blok?.testimonials[current - 1].logo?.filename && (
              <div className="testimonial-card__logo">
                <img
                  src={blok?.testimonials[current - 1].logo?.filename}
                  alt=""
                />
              </div>
            )}
            <p className="testimonial-card__quote p-l">
              <LetterReveal>
                <span>{blok?.testimonials[current - 1].quote}</span>
              </LetterReveal>
            </p>
            <div className="testimonial-card__byline">
              {blok?.testimonials[current - 1].headshot?.filename && (
                <img
                  className="testimonial-card__avatar"
                  src={storyblokLoader({
                    src: blok?.testimonials[current - 1].headshot.filename,
                    width: 96,
                  })}
                  alt={blok?.testimonials[current - 1].name}
                />
              )}
              <div>
                <p className="testimonial-card__name">
                  {blok?.testimonials[current - 1].name}
                </p>
                <p className="testimonial-card__role">
                  {blok?.testimonials[current - 1].role}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="home-testimonials__footer__wrapper layout-block">
        <div className="home-testimonials__footer layout-grid-inner">
          {blok?.testimonials.length > 1 && (
            <div className="footer-item current">
              <BtnIcon onClick={goToPrevStep} disabled={!canGoToPrevStep}>
                <Arrow />
              </BtnIcon>
              <div className="footer-item__counter">
                {Array.from({ length: blok?.testimonials.length }).map(
                  (_, index) => (
                    <span
                      className={current === index + 1 ? "active" : ""}
                      key={index}
                    />
                  )
                )}
              </div>
              <BtnIcon onClick={goToNextStep} flip disabled={!canGoToNextStep}>
                <Arrow />
              </BtnIcon>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
