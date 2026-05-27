"use client";

import ArticleBlock from "@/app/components/globals/article-block";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Label } from "@/app/components/globals/label";
import { Slider, useSlider } from "@/app/components/globals/slider";
import { Arrow } from "@/app/components/globals/svg/arrow";
import useBreakpoints from "@/hooks/useBreakpoints";
import { useMemo } from "react";
import "./style.scss";

const SliderControls = () => {
  const { scrollPrev, scrollNext, scrollProgress } = useSlider();

  return (
    <div className="sliderControls">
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
};

export function Recirc({ items }) {
  const { isDesktop } = useBreakpoints();

  const showControls = useMemo(() => {
    return !isDesktop ? items.length > 4 : items.length > 4;
  }, [isDesktop]);

  return (
    items.length > 0 && (
      <section className="recirc layout-grid">
        <div className="inner">
          <Label contrast>Blog</Label>

          <div className="recirc--header">
            <h5 className="h1">More Articles</h5>
          </div>

          <Slider
            emblaApi={{
              align: "start",
              watchDrag: false,
              slidesToScroll: !isDesktop ? 2 : 4,
            }}
          >
            {showControls && <SliderControls />}
            <div className="articles">
              <Slider.Slides>
                {items.map((item) => (
                  <ArticleBlock
                    className="articleBlock"
                    blok={item}
                    key={item.uuid}
                  />
                ))}
              </Slider.Slides>
            </div>
          </Slider>
        </div>
      </section>
    )
  );
}
