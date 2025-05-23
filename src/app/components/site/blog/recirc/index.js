'use client'

import { Label } from '@/app/components/globals/label'
import ArticleBlock from '@/app/components/globals/article-block'
import { useMemo } from 'react'
import useBreakpoints from '@/hooks/useBreakpoints'
import "./style.scss"
import { Slider, useSlider } from '@/app/components/globals/slider'

const SliderControls = () => {
  const { scrollPrev, scrollNext, scrollProgress } = useSlider()

  return (
    <div className="sliderControls">
      <button
        className={scrollProgress > 0.01 ? "active" : ''}
        onClick={scrollPrev}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
            fill="#594CE9"
          />
          <path
            d="M11 9.19531L10.5286 9.66672L12.8619 12.0001L10.5286 14.3334L11 14.8048L13.8047 12L11 9.19531Z"
            fill="white"
          />
        </svg>
      </button>
      <button
        className={scrollProgress < 0.99 ? "active" : ''}
        onClick={scrollNext}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
            fill="#594CE9"
          />
          <path
            d="M11 9.19531L10.5286 9.66672L12.8619 12.0001L10.5286 14.3334L11 14.8048L13.8047 12L11 9.19531Z"
            fill="white"
          />
        </svg>
      </button>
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
