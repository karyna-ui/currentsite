"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Arrow } from "@/app/components/globals/svg/arrow";
import "./style.scss";

import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { useStep } from "usehooks-ts";
import { Data } from "./data/";

export function HomeTestimonials() {
  const [current, helpers] = useStep(Data.length);

  const { goToNextStep, goToPrevStep, canGoToNextStep, canGoToPrevStep } =
    helpers;

  return (
    <section className="home-testimonials">
      <div className="layout-grid">
        <Squares top />
        <div className="home-testimonials__title">
          <TitleBlok centered />
        </div>
      </div>
      <div className="layout-grid">
        <div className="home-testimonials__list">
          <div className="testimonial-item layout-grid-inner">
            <div className="home-testimonials__list--media">
              <div className="block" key={current}>
                <p className="p-m">
                  <LetterReveal>
                    <span>{Data[current - 1].name}</span>
                  </LetterReveal>
                </p>
                <p className="p-s">
                  <LetterReveal>
                    <span>{Data[current - 1].role}</span>
                  </LetterReveal>
                </p>
              </div>
            </div>
            <div className="home-testimonials__list--content">
              <p className="p-l" key={current}>
                <LetterReveal>
                  <span>{Data[current - 1].description}</span>
                </LetterReveal>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="layout-block">
        <div className="home-testimonials__footer layout-grid-inner">
          <div className="layout-grid-inner col-span-full">
            <div className="footer-item prev">
              {canGoToPrevStep && (
                <p className="p-s opacity-50" key={current}>
                  <LetterReveal>
                    <span>{Data[current - 2].name}</span>
                  </LetterReveal>
                </p>
              )}
            </div>
            <div className="footer-item name" key={current}>
              <p className="p-m">
                <LetterReveal>
                  <span>{Data[current - 1].name}</span>
                </LetterReveal>
              </p>
              <p className="p-s">
                <LetterReveal>
                  <span>{Data[current - 1].role}</span>
                </LetterReveal>
              </p>
            </div>
            <div className="footer-item next">
              <p className="p-s opacity-50">
                <LetterReveal>
                  <span>{Data[current - 1].name}</span>
                </LetterReveal>
              </p>
            </div>
          </div>

          <div className="footer-item current">
            <BtnIcon onClick={goToPrevStep} disabled={!canGoToPrevStep}>
              <Arrow />
            </BtnIcon>
            <div className="footer-item__counter">
              {Array.from({ length: Data.length }).map((_, index) => (
                <span
                  className={current === index + 1 ? "active" : ""}
                  key={index}
                />
              ))}
            </div>
            <BtnIcon onClick={goToNextStep} flip disabled={!canGoToNextStep}>
              <Arrow />
            </BtnIcon>
          </div>
        </div>
      </div>
    </section>
  );
}
