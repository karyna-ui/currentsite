"use client";

import ArticleBlock from "@/app/components/globals/article-block";
import { ArrowButton } from "@/app/components/globals/arrow-button";
import { Label } from "@/app/components/globals/label";
import { Slider, useSlider } from "@/app/components/globals/slider";
import { Blok } from "@/libs/types/const";
import "./style.scss";

type LatestUpdatesProps = {
  articles: Blok[];
  eyebrow?: string;
  title?: string;
};

function SliderControls() {
  const { scrollPrev, scrollNext, scrollProgress } = useSlider();

  return (
    <div className="latestUpdates__controls">
      <ArrowButton
        direction="prev"
        onClick={scrollPrev}
        disabled={scrollProgress <= 0.01}
        aria-label="Previous updates"
      />
      <ArrowButton
        direction="next"
        onClick={scrollNext}
        disabled={scrollProgress >= 0.99}
        aria-label="Next updates"
      />
    </div>
  );
}

export function LatestUpdates({
  articles,
  eyebrow = "How it's going",
  title = "Latest updates",
}: LatestUpdatesProps) {
  if (!articles?.length) return null;

  return (
    <section className="latestUpdates">
      <div className="layout-grid">
        <div className="latestUpdates__inner">
          <Slider emblaApi={{ align: "start", slidesToScroll: 1 }}>
            <div className="latestUpdates__header">
              <div className="latestUpdates__heading">
                <Label>{eyebrow}</Label>
                <h2 className="latestUpdates__title t-h2">{title}</h2>
              </div>
              {articles.length > 1 && <SliderControls />}
            </div>

            <div className="latestUpdates__track">
              <Slider.Slides>
                {articles.map((item, index) => (
                  <ArticleBlock
                    blok={item}
                    key={item.uuid ?? index}
                    priority={index === 0}
                  />
                ))}
              </Slider.Slides>
            </div>
          </Slider>
        </div>
      </div>
    </section>
  );
}
