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

// TEMPORARY local preview of new quotes, shown with the Storyblok ones until
// they're entered there (then delete). `headshotSrc` and `logoSrc` are local
// files, so they skip the Storyblok image loader.
const PREVIEW_TESTIMONIALS: Blok[] = [
  {
    _uid: "preview-sanjar-junisbai-higgsfield",
    component: "testimonial",
    quote:
      "After adding additional models to the platform, we needed H100 capacity quickly for production inference. Hyperbolic was able to get us the capacity fast, on demand, gradually building up to the total volume we needed. Once things stabilized, they converted us to a reserved contract at a rate that was 35% cheaper than on-demand and 20% cheaper than anything else we were seeing in the market.",
    name: "Sanjar Junisbai",
    role: "Business Development Manager at Higgsfield",
    headshotSrc: "/images/testimonials/sanjar-junisbai-higgsfield.webp",
    logoSrc: "/images/testimonials/higgsfield-logo.png",
  },
  {
    _uid: "preview-ivan-burazin-daytona",
    component: "testimonial",
    quote:
      "As demand for Daytona’s GPU sandboxes grows, we need compute capacity that can grow with us. Hyperbolic makes it easy to access GPUs, even on short notice. We use their API in our operations, and their responsive team helps us get new capacity up and running so we can scale the compute available to our customers.",
    name: "Ivan Burazin",
    role: "Co-Founder & CEO at Daytona",
    headshotSrc: "/images/testimonials/ivan-burazin-daytona.webp",
    logoSrc: "/images/testimonials/daytona-logo.png",
  },
  {
    _uid: "preview-xiaohan-fu-gray-swan",
    component: "testimonial",
    quote:
      "We needed an H200 cluster quickly, and Hyperbolic made the process simple. We spun up the capacity on demand through the platform, without a sales call or quota approval, and our team could start working right away.",
    name: "Xiaohan Fu",
    role: "Member of Technical Staff, Gray Swan AI",
    headshotSrc: "/images/testimonials/xiaohan-fu-gray-swan.webp",
    logoSrc: "/images/testimonials/gray-swan-logo.png",
  },
  {
    _uid: "preview-aurora-neural-motion",
    component: "testimonial",
    quote:
      "We used Hyperbolic to train NM Gen-ET, our model for generating synthetic robotics training data. We could get GPUs when we needed them, without waiting around for capacity, and the pricing was straightforward and more affordable than the big clouds, which matters for an early-stage team like ours. The training runs were reliable, so we could spend our time improving the model instead of dealing with infrastructure.",
    name: "Aurora",
    role: "Founder & CEO, Neural Motion",
    headshotSrc: "/images/testimonials/aurora-neural-motion.webp",
    logoSrc: "/images/testimonials/neural-motion-logo.png",
  },
  {
    _uid: "preview-arthur-renard-xent-labs",
    component: "testimonial",
    quote:
      "Hyperbolic has been a valuable compute partner for our research on Cross-Entropy Games and Frost Training, helping us run the experiments behind this work. We’re excited to continue working with them as we scale.",
    name: "Arthur Renard",
    role: "Founding Engineer, Xent Labs",
    headshotSrc: "/images/testimonials/arthur-renard-xent-labs.webp",
    logoSrc: "/images/testimonials/xent-labs-logo.png",
  },
  {
    _uid: "preview-weixiao-xia-happyrobot",
    component: "testimonial",
    quote:
      "We’ve used Hyperbolic to develop several of our internal models, including our TTS model, that are now being deployed in production. The platform has been straightforward to use, and the pricing has been competitive with other options we evaluated.",
    name: "Weixiao Xia",
    role: "AI Research Engineer, HappyRobot",
    headshotSrc: "/images/testimonials/weixiao-xia-happyrobot.webp",
    logoSrc: "/images/testimonials/happyrobot-logo.png",
  },
  {
    _uid: "preview-kai-huang-parasail",
    component: "testimonial",
    quote:
      "Hyperbolic has helped us quickly scale our GPU fleet to support our customers’ burst workloads. They’ve provided capacity on short notice, and their engineers work closely with our team to bring it online for customer inference workloads.",
    name: "Kai Huang",
    role: "Head of Product, Parasail",
    headshotSrc: "/images/testimonials/kai-huang-parasail.webp",
    logoSrc: "/images/testimonials/parasail-logo.png",
  },
];

// TEMPORARY display order (Higgsfield, then the largest companies, then
// university research), by person, until the order is set in Storyblok.
// Quotes not listed here keep their place after these.
const PREVIEW_ORDER = [
  "Sanjar Junisbai", // Higgsfield (first by request)
  "Reynold Xin", // Databricks
  "Clém Delangue", // Hugging Face
  "Lianmin Zheng", // xAI
  "Weixiao Xia", // HappyRobot
  "Ivan Burazin", // Daytona
  "Kai Huang", // Parasail
  "Taesung Park", // Reve AI
  "Xiaohan Fu", // Gray Swan AI
  "Ryan Hanrui Wang", // Eigen AI
  "Adam Yala", // Voio
  "Aurora", // Neural Motion
  "Arthur Renard", // Xent Labs
  "Prof. Yi Ma", // HKU / UC Berkeley
  "Xiaolong Wang", // UCSD
];

const orderRank = (t: Blok) => {
  const i = PREVIEW_ORDER.indexOf(String(t.name ?? "").trim());
  return i === -1 ? PREVIEW_ORDER.length : i;
};

export function Testimonials() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const testimonials = useMemo(
    () =>
      [...((blok?.testimonials ?? []) as Blok[]), ...PREVIEW_TESTIMONIALS]
        // Stable sort: unlisted quotes keep their relative order at the end.
        .map((t, i) => ({ t, i }))
        .sort((a, b) => orderRank(a.t) - orderRank(b.t) || a.i - b.i)
        .map(({ t }) => t),
    [blok?.testimonials]
  );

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
          {/* Always present, so a quote without a logo still lines up. */}
          <div className="testimonial-card__logo">
            {(testimonial.logoSrc || testimonial.logo?.filename) && (
              <img src={testimonial.logoSrc ?? testimonial.logo.filename} alt="" />
            )}
          </div>
          <p className="testimonial-card__quote p-m">
            <LetterReveal>
              <span>{testimonial.quote}</span>
            </LetterReveal>
          </p>
          <div className="testimonial-card__byline">
            {(testimonial.headshotSrc || testimonial.headshot?.filename) && (
              <img
                className="testimonial-card__avatar"
                src={
                  testimonial.headshotSrc ??
                  storyblokLoader({
                    src: testimonial.headshot.filename,
                    width: 96,
                  })
                }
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
