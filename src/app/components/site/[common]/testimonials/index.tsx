"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { ArrowButton } from "@/app/components/globals/arrow-button";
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

  // Mirrors `page` so the resize handler can read the current page without
  // depending on it — the observer is set up once and must not be torn down
  // and rebuilt on every page change.
  const pageRef = useRef(0);

  const applyPage = useCallback(
    (target: number) => {
      const next = offsetForPage(target);
      pageRef.current = next.page;
      setPageCount(next.pageCount);
      setPage(next.page);
      setOffset(next.offset);
    },
    [offsetForPage]
  );

  // Re-measure on resize: the number of cards per page changes with the
  // breakpoint, so both the page count and the offset of the current page
  // move. Re-applying the current page also pulls it back into range when a
  // narrower layout leaves fewer pages than before.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const remeasure = () => applyPage(pageRef.current);
    remeasure();
    const observer = new ResizeObserver(remeasure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [applyPage, testimonials.length]);

  const goToPage = applyPage;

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
          <TitleBlok eyebrow={blok?.eyebrow} title={blok?.title} />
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
              <div className="footer-item__arrows">
                <ArrowButton
                  direction="prev"
                  onClick={() => goToPage(page - 1)}
                  disabled={page === 0}
                  aria-label="Previous testimonials"
                />
                <ArrowButton
                  direction="next"
                  onClick={() => goToPage(page + 1)}
                  disabled={page === pageCount - 1}
                  aria-label="Next testimonials"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
