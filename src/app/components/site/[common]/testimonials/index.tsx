"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Arrow } from "@/app/components/globals/svg/arrow";
import "./style.scss";

import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { GLImage } from "@/app/components/three/image";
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
        <div className="home-testimonials__hidden-image">
          <div></div>
        </div>
        <div className="home-testimonials__list">
          <div className="testimonial-item layout-grid-inner">
            <div className="home-testimonials__list--media" key={current}>
              {/* <img src={blok?.testimonials[current - 1].headshot.filename} /> */}
              <GLImage
                options={{
                  texture: blok?.testimonials[
                    current - 1
                  ].headshot.filename.replace("https://a", "https://a2"),
                  // heatMap: blok?.testimonials[
                  //   current - 1
                  // ].headshot_heatmap.filename.replace(
                  //   "https://a",
                  //   "https://a2"
                  // ),
                  contain: false,
                  dynamic: true,
                  radius: 0.75,
                  hover: true,
                }}
              />

              <div className="block" key={current}>
                <p className="p-m">
                  <LetterReveal>
                    <span>{blok?.testimonials[current - 1].name}</span>
                  </LetterReveal>
                </p>
                <p className="p-s">
                  <LetterReveal>
                    <span>{blok?.testimonials[current - 1].role}</span>
                  </LetterReveal>
                </p>
              </div>
            </div>

            <div className="home-testimonials__list--content">
              <p className="p-l" key={current}>
                <LetterReveal>
                  <span>{blok?.testimonials[current - 1].quote}</span>
                </LetterReveal>
              </p>
              <div className="logo-wrapper">
                {blok?.testimonials[current - 1].logo?.filename && (
                  <img src={blok?.testimonials[current - 1].logo?.filename} />
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="home-testimonials__hidden-image right">
          <div></div>
        </div>
      </div>
      <div className="home-testimonials__footer__wrapper layout-block">
        <div className="home-testimonials__footer layout-grid-inner">
          <div className="layout-grid-inner col-span-full">
            <div className="footer-item prev">
              {canGoToPrevStep && (
                <p className="p-m opacity-50" key={current}>
                  <LetterReveal>
                    <span>{blok?.testimonials[current - 2].name}</span>
                  </LetterReveal>
                </p>
              )}
            </div>

            <div className="footer-item name" key={current}>
              <p className="p-m" key={current}>
                <LetterReveal>
                  <span>{blok?.testimonials[current - 1].name}</span>
                </LetterReveal>
              </p>
              <p className="p-s">
                <LetterReveal key={current}>
                  <span>{blok?.testimonials[current - 1].role}</span>
                </LetterReveal>
              </p>
            </div>

            <div className="footer-item next">
              <p className="p-m opacity-50">
                <LetterReveal>
                  <span>{blok?.testimonials[current]?.name}</span>
                </LetterReveal>
              </p>
            </div>
          </div>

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
