'use client'

import { Label } from '@/app/components/globals/label'
import ArticleBlock from '@/app/components/globals/article-block'
import { useMemo } from 'react'
import useBreakpoints from '@/hooks/useBreakpoints'
import "./style.scss"
import { Slider, useSlider } from '@/app/components/globals/slider'
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Arrow } from "@/app/components/globals/svg/arrow";

const SliderControls = () => {
  const { scrollPrev, scrollNext, scrollProgress } = useSlider()

  return (
    <div className="sliderControls">
      <BtnIcon
        className={scrollProgress > 0.01 ? "active" : ''}
        onClick={scrollPrev}
      >
        <Arrow/>
      </BtnIcon>
      <BtnIcon
        className={scrollProgress < 0.99 ? "active" : ''}
        onClick={scrollNext}
        flip
      >
        <Arrow/>
      </BtnIcon>
    </div>
  )
}

export function Recirc({ items }) {
  const { isDesktop } = useBreakpoints()

  const showControls = useMemo(() => {
    return !isDesktop ? items.length > 4 : items.length > 4
  }, [isDesktop])

  return (
    items.length > 0 && (
      <section className="recirc layout-grid">
        <div className="inner">
          <Label contrast>Blog</Label>
          <h5 className="h1">More Articles</h5>

          <Slider
            emblaApi={{
              align: 'start',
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
  )
}
