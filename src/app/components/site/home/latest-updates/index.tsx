"use client";

import ArticleBlock from "@/app/components/globals/article-block";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Label } from "@/app/components/globals/label";
import { Slider, useSlider } from "@/app/components/globals/slider";
import { Arrow } from "@/app/components/globals/svg/arrow";
import { Blok } from "@/libs/types/const";
import "./style.scss";

type LatestUpdatesProps = {
  articles: Blok[];
};

function SliderControls() {
  const { scrollPrev, scrollNext, scrollProgress } = useSlider();

  return (
    <div className="latestUpdates__controls">
      <BtnIcon
        className={scrollProgress > 0.01 ? "active" : ""}
        onClick={scrollPrev}
      >
        <Arrow />
      </BtnIcon>
      <BtnIcon
        className={scrollProgress < 0.99 ? "active" : ""}
        onClick={scrollNext}
        flip
      >
        <Arrow />
      </BtnIcon>
    </div>
  );
}

export function LatestUpdates({ articles }: LatestUpdatesProps) {
  if (!articles?.length) return null;

  return (
    <section className="latestUpdates">
      <div className="layout-grid">
        <div className="latestUpdates__inner">
          <Slider emblaApi={{ align: "start", slidesToScroll: 1 }}>
            <div className="latestUpdates__header">
              <div className="latestUpdates__heading">
                <Label>How it&apos;s going</Label>
                <h2 className="latestUpdates__title t-h2">Latest updates</h2>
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
