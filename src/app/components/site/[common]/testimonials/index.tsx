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
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function Testimonials() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const testimonials = (blok?.testimonials ?? []) as Blok[];

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);
  const [page, setPage] = useState(0);
  const [offset, setOffset] = useState(0);

  // The track is moved with a transform rather than being a scroll container.
  // As a scroller it was unusable here: this block sits under the global Lenis
  // smooth-scroll wrapper, and a scroll started from a React handler was
  // repeatedly cancelled or clamped back to 0 — the arrow moved the dot but
  // not the cards. A transform is not scroll state, so nothing outside this
  // component can reset it.
  //
  // How many cards fit a page is decided in CSS (see the card width steps in
  // style.scss); it is measured back here rather than restating breakpoints,
  // so the two can't drift apart. Note a page advances by cards *plus* their
  // gaps (stride), which is one gap wider than the visible width.
  const readMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || viewport.clientWidth === 0) return null;
    const cards = Array.from(
      track.querySelectorAll<HTMLElement>(".testimonial-card")
    );
    if (cards.length === 0) return null;
    const cardWidth = cards[0].offsetWidth;
    if (cardWidth === 0) return null;
    const stride =
      cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : cardWidth;
    const gap = stride - cardWidth;
    const perPage = Math.max(
      1,
      Math.round((viewport.clientWidth + gap) / stride)
    );
    return {
      perPage,
      pageCount: Math.max(1, Math.ceil(cards.length / perPage)),
      // Last page is short: stop flush with the end rather than overshooting
      // into empty space, which would show a gap instead of a full row.
      maxOffset: Math.max(0, track.scrollWidth - viewport.clientWidth),
      pageWidth: perPage * stride,
    };
  }, []);

  const offsetForPage = useCallback(
    (target: number) => {
      const m = readMetrics();
      if (!m) return { page: 0, offset: 0, pageCount: 1 };
      const clamped = Math.max(0, Math.min(target, m.pageCount - 1));
      return {
        page: clamped,
        offset: Math.min(clamped * m.pageWidth, m.maxOffset),
        pageCount: m.pageCount,
      };
    },
    [readMetrics]
  );

  // Re-measure on resize and pull the current page back in range if the
  // breakpoint change reduced the number of pages.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const remeasure = () => {
      setPage((current) => {
        const next = offsetForPage(current);
        setPageCount(next.pageCount);
        setOffset(next.offset);
        return next.page;
      });
    };
    remeasure();
    const observer = new ResizeObserver(remeasure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [offsetForPage, testimonials.length]);

  const goToPage = useCallback(
    (target: number) => {
      const next = offsetForPage(target);
      setPageCount(next.pageCount);
      setPage(next.page);
      setOffset(next.offset);
    },
    [offsetForPage]
  );

  // The cards are memoised so that changing the page re-renders only the
  // footer and the track's transform, never the card contents — re-running
  // LetterReveal on every page change would re-split all eight quotes.
  const cards = useMemo(
    () =>
      testimonials.map((testimonial, index) => (
        <div className="testimonial-card" key={index}>
          {testimonial.logo?.filename && (
            <div className="testimonial-card__logo">
              <img src={testimonial.logo.filename} alt="" />
            </div>
          )}
          <p className="testimonial-card__quote p-m">
            <LetterReveal>
              <span>{testimonial.quote}</span>
            </LetterReveal>
          </p>
          <div className="testimonial-card__byline">
            {testimonial.headshot?.filename && (
              <img
                className="testimonial-card__avatar"
                src={storyblokLoader({
                  src: testimonial.headshot.filename,
                  width: 96,
                })}
                alt={testimonial.name}
              />
            )}
            <div>
              <p className="testimonial-card__name">{testimonial.name}</p>
              <p className="testimonial-card__role">{testimonial.role}</p>
            </div>
          </div>
        </div>
      )),
    [testimonials]
  );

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
          <div className="home-testimonials__viewport" ref={viewportRef}>
            <div
              className="home-testimonials__track"
              ref={trackRef}
              style={{ transform: `translate3d(${-offset}px, 0, 0)` }}
            >
              {cards}
            </div>
          </div>
        </div>
      </div>
      <div className="home-testimonials__footer__wrapper layout-block">
        <div className="home-testimonials__footer layout-grid-inner">
          {pageCount > 1 && (
            <div className="footer-item current">
              <BtnIcon onClick={() => goToPage(page - 1)} disabled={page === 0}>
                <Arrow />
              </BtnIcon>
              <div className="footer-item__counter">
                {Array.from({ length: pageCount }).map((_, index) => (
                  <button
                    type="button"
                    className={page === index ? "active" : ""}
                    key={index}
                    onClick={() => goToPage(index)}
                    aria-label={`Go to testimonials page ${index + 1} of ${pageCount}`}
                    aria-current={page === index}
                  />
                ))}
              </div>
              <BtnIcon
                onClick={() => goToPage(page + 1)}
                flip
                disabled={page === pageCount - 1}
              >
                <Arrow />
              </BtnIcon>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
