/* eslint-disable @typescript-eslint/no-unused-expressions */

import cn from 'clsx'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import "./style.scss"

const SliderContext = createContext(/** @type {any} */ ({}))

export function useSlider() {
  return useContext(SliderContext)
}

export const Slider = (
  /** @type {{ children?: any, emblaApi?: any, enabled?: boolean, customProps?: any }} */ {
    children,
    emblaApi = { autoplay: false },
    enabled = true,
    customProps = {},
  },
) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const autoplay = Autoplay(
    { delay: emblaApi?.autoplay?.delay || null },
    (emblaRoot) => emblaRoot.parentElement,
  )
  const [emblaRef, embla] = useEmblaCarousel(
    emblaApi,
    emblaApi.autoplay ? [autoplay] : [],
  )

  const scrollPrev = useCallback(() => {
    embla && embla.scrollPrev()
  }, [embla])

  const scrollNext = useCallback(() => {
    embla && embla.scrollNext()
  }, [embla])

  const scrollTo = useCallback(
    (index) => embla && embla.scrollTo(index),
    [embla],
  )

  const getScrollProgress = useCallback(() => {
    embla && setScrollProgress(Math.max(0, Math.min(1, embla.scrollProgress())))
  }, [embla])

  const getScrollSnap = useCallback(() => {
    setCurrentIndex(embla.selectedScrollSnap())
  }, [embla])

  useEffect(() => {
    if (!embla) return

    getScrollSnap()
    getScrollProgress()

    embla.on('select', getScrollSnap)
    embla.on('scroll', getScrollProgress)
    embla.on('reInit', getScrollProgress)

    const cleanup = () => {
      embla?.off('select', getScrollSnap)
      embla?.off('scroll', getScrollProgress)
      embla?.off('reInit', getScrollProgress)
      embla?.destroy()
    }

    return cleanup
  }, [embla])

  useEffect(() => {
    if (!enabled && embla) {
      embla.destroy()
    }
  }, [embla, enabled])

  return (
    <SliderContext.Provider
      value={{
        emblaRef,
        currentIndex,
        setCurrentIndex,
        scrollPrev,
        scrollNext,
        scrollTo,
        scrollProgress,
        customProps,
      }}
    >
      {children}
    </SliderContext.Provider>
  )
}

const Slides = ({ children, className = "" }) => {
  const { emblaRef } = useSlider()

  return (
    <div className={cn("slider", className)} ref={emblaRef}>
      <div className="container">{children}</div>
    </div>
  )
}

Slider.Slides = Slides
