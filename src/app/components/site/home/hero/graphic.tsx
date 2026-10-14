"use client";
import { type RefObject, useEffect, useRef } from "react";

// Hyperbola line graphic with dots travelling along its upper-left arm.
// Geometry is authored in a 2174x1422 viewBox; the gradient in the 1440x900
// page frame of the source design.

type Pt = { x: number; y: number };
type Cubic = { p0: Pt; p1: Pt; p2: Pt; p3: Pt };
type Dot = { start: number; duration: number; radiusScale: number };

const VB_W = 2174;
const VB_H = 1422;
const CROSSING: Pt = { x: 1193.3, y: 710.578 };

const reflect = (p: Pt): Pt => ({
  x: 2 * CROSSING.x - p.x,
  y: 2 * CROSSING.y - p.y,
});

const UPPER: Cubic = {
  p0: { x: 810.293, y: CROSSING.y },
  p1: { x: 1021.27, y: CROSSING.y },
  p2: { x: CROSSING.x, y: 538.551 },
  p3: { x: CROSSING.x, y: 327.578 },
};
const LOWER: Cubic = {
  p0: reflect(UPPER.p0),
  p1: reflect(UPPER.p1),
  p2: reflect(UPPER.p2),
  p3: reflect(UPPER.p3),
};

function cubicPoint(t: number, p0: Pt, p1: Pt, p2: Pt, p3: Pt): Pt {
  const mt = 1 - t;
  return {
    x:
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x,
    y:
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y,
  };
}

const sampleCubic = (c: Cubic, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => cubicPoint(i / n, c.p0, c.p1, c.p2, c.p3));

const UPPER_PTS = sampleCubic(UPPER, 40);
const LOWER_PTS = sampleCubic(LOWER, 40);
const VLINE: Pt[] = [
  { x: CROSSING.x, y: -60 },
  { x: CROSSING.x, y: VB_H + 60 },
];
const HLINE: Pt[] = [
  { x: -60, y: CROSSING.y },
  { x: VB_W + 60, y: CROSSING.y },
];

const LINE_WIDTH_VB = 2.1;
const TEXT_GAP = 44;
const EDGE_FADE_PX = 90;
const DOT_SPEED_PX_PER_S = 380;
const DOT_STAGGER_RATIO = 0.5;
const DOT_RADIUS_VB = 6;

const GRAD_STOPS = [
  { offset: 0.0, color: "#2A19E1" },
  { offset: 0.2, color: "#594CE9" },
  { offset: 0.4, color: "#9087F0" },
  { offset: 0.6, color: "#E0DEF5" },
  { offset: 1.0, color: "#E0DEF5" },
];
const GRAD = { x1: 3.5, y1: 571.078, x2: 1926.5, y2: 1680.08 };

// Dot path: straight in from the left, up the curve, out the top.
const PT_START: Pt = { x: 90, y: CROSSING.y };
const PT_BEND: Pt = { x: 810.293, y: CROSSING.y };
const PT_TOP: Pt = { x: CROSSING.x, y: 327.578 };
const PT_END: Pt = { x: CROSSING.x, y: -20 };

function dotPathPointRaw(u: number): Pt {
  if (u <= 0.38) {
    const t = u / 0.38;
    return { x: PT_START.x + (PT_BEND.x - PT_START.x) * t, y: PT_START.y };
  }
  if (u <= 0.82) {
    return cubicPoint((u - 0.38) / 0.44, PT_BEND, UPPER.p1, UPPER.p2, PT_TOP);
  }
  const t = (u - 0.82) / 0.18;
  return {
    x: PT_TOP.x + (PT_END.x - PT_TOP.x) * t,
    y: PT_TOP.y + (PT_END.y - PT_TOP.y) * t,
  };
}

// Arc-length table so dots move at constant on-screen speed across the
// straight and curved segments.
const ARC = (() => {
  const N = 240;
  const pts = Array.from({ length: N + 1 }, (_, i) => dotPathPointRaw(i / N));
  const dist = [0];
  for (let i = 1; i <= N; i++) {
    dist.push(dist[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  }
  return { pts, dist, total: dist[N], N };
})();

function dotPathPoint(s: number): Pt {
  const target = Math.max(0, Math.min(1, s)) * ARC.total;
  let lo = 0;
  let hi = ARC.N;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ARC.dist[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  const i = Math.max(1, lo);
  const d0 = ARC.dist[i - 1];
  const d1 = ARC.dist[i];
  const t = d1 > d0 ? (target - d0) / (d1 - d0) : 0;
  const p0 = ARC.pts[i - 1];
  const p1 = ARC.pts[i];
  return { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t };
}

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function dotOpacity(u: number) {
  if (u < 0.14) return easeInOutSine(u / 0.14);
  if (u > 0.82) return easeInOutSine((1 - u) / 0.18);
  return 1;
}

type HeroGraphicProps = {
  heroRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  textRef: RefObject<HTMLElement | null>;
};

export function HeroGraphic({ heroRef, contentRef, titleRef, textRef }: HeroGraphicProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const cv = canvasRef.current;
    const glow = glowRef.current;
    const ctx = cv?.getContext("2d");
    if (!hero || !stage || !cv || !glow || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let SCALE = 1;
    let CX = 0;
    let CY = 0;
    let visLeft = 0;
    let visTop = 0;
    let visRight = 0;
    let visBottom = 0;
    let gradient: CanvasGradient | null = null;
    let dots: Dot[] = [];
    let inView = true;
    let raf = 0;
    let spawnTimer = 0;

    const dotTravelMs = () => ((ARC.total * SCALE) / DOT_SPEED_PX_PER_S) * 1000;

    function resize() {
      const rect = stage!.getBoundingClientRect();
      const heroRect = hero!.getBoundingClientRect();
      // Capped at 1.5x: full-size canvases repainted every frame; 2x on Retina
      // quadrupled the work for little visible gain on thin lines.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = rect.width;
      H = rect.height;
      cv!.width = Math.round(W * dpr);
      cv!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      SCALE = W / VB_W;
      CX = W * (CROSSING.x / VB_W);
      CY = H * (CROSSING.y / VB_H);

      // The stage bleeds past the hero, so fades and the gradient key off
      // the hero's visible box in canvas-local coordinates.
      visLeft = heroRect.left - rect.left;
      visTop = heroRect.top - rect.top;
      visRight = visLeft + heroRect.width;
      visBottom = visTop + heroRect.height;
      gradient = null;

      const hh = heroRect.height;
      const contentBottom = contentRef.current
        ? contentRef.current.getBoundingClientRect().bottom - heroRect.top
        : hh * 0.5;

      if (heroRect.width <= 820) {
        // Narrow: crossing near the right edge, horizontal line below the copy.
        CX = visLeft + heroRect.width * 0.93;
        CY = visTop + (contentBottom + (hh - hh * 0.18)) / 2;
        SCALE = Math.max(SCALE, (hh / VB_H) * 1.1);
      } else {
        // Desktop: line at 70% of the hero, never within TEXT_GAP of the copy.
        CY = visTop + Math.min(hh - 40, Math.max(hh * 0.7, contentBottom + TEXT_GAP));
      }
    }

    // Shrink the headline/subcopy until the copy clears the horizontal line.
    function fitText() {
      const h1 = titleRef.current;
      const sub = textRef.current;
      const content = contentRef.current;
      if (!h1 || !content) return;
      h1.style.fontSize = "";
      if (sub) sub.style.fontSize = "";

      const heroRect = hero!.getBoundingClientRect();
      const limitY = () =>
        heroRect.width > 820 && CY > 0
          ? stage!.getBoundingClientRect().top - heroRect.top + CY
          : heroRect.height - 40;

      let fs = parseFloat(getComputedStyle(h1).fontSize);
      let sfs = sub ? parseFloat(getComputedStyle(sub).fontSize) : 0;
      let guard = 0;
      while (
        content.getBoundingClientRect().bottom - heroRect.top + TEXT_GAP > limitY() &&
        fs > 28 &&
        guard++ < 24
      ) {
        fs -= 3;
        h1.style.fontSize = `${fs}px`;
        if (sub && sfs > 14) {
          sfs -= 0.5;
          sub.style.fontSize = `${sfs}px`;
        }
      }
    }

    function layout() {
      resize();
      fitText();
      resize();
      // Keep in-flight dots at the same progress under the new duration.
      const now = performance.now();
      const tNew = dotTravelMs();
      for (const d of dots) {
        const u = Math.min(1, (now - d.start) / d.duration);
        d.duration = tNew;
        d.start = now - u * tNew;
      }
    }

    function edgeFade(px: number, py: number) {
      if (px < visLeft - EDGE_FADE_PX || px > visRight + EDGE_FADE_PX) return 0;
      if (py < visTop - EDGE_FADE_PX || py > visBottom + EDGE_FADE_PX) return 0;
      let f = 1;
      if (px < visLeft) f = Math.min(f, 1 - (visLeft - px) / EDGE_FADE_PX);
      if (px > visRight) f = Math.min(f, 1 - (px - visRight) / EDGE_FADE_PX);
      if (py < visTop) f = Math.min(f, 1 - (visTop - py) / EDGE_FADE_PX);
      if (py > visBottom) f = Math.min(f, 1 - (py - visBottom) / EDGE_FADE_PX);
      return Math.max(0, f);
    }

    function getGradient() {
      if (gradient) return gradient;
      const hw = visRight - visLeft;
      const hh = visBottom - visTop;
      gradient = ctx!.createLinearGradient(
        visLeft + hw * (GRAD.x1 / 1440),
        visTop + hh * (GRAD.y1 / 900),
        visLeft + hw * (GRAD.x2 / 1440),
        visTop + hh * (GRAD.y2 / 900)
      );
      for (const s of GRAD_STOPS) gradient.addColorStop(s.offset, s.color);
      return gradient;
    }

    function strokePoly(pts: Pt[]) {
      ctx!.beginPath();
      pts.forEach((pt, i) => {
        const x = CX + (pt.x - CROSSING.x) * SCALE;
        const y = CY + (pt.y - CROSSING.y) * SCALE;
        if (i === 0) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      });
      ctx!.stroke();
    }

    function draw(now: number) {
      if (W <= 0) return;
      ctx!.clearRect(0, 0, W, H);
      ctx!.strokeStyle = "#fff";
      ctx!.fillStyle = "#fff";
      ctx!.lineWidth = LINE_WIDTH_VB * SCALE;
      ctx!.lineJoin = "round";
      ctx!.lineCap = "round";
      ctx!.globalAlpha = 1;

      strokePoly(VLINE);
      strokePoly(HLINE);
      strokePoly(UPPER_PTS);
      strokePoly(LOWER_PTS);

      dots = dots.filter((d) => now < d.start + d.duration);
      for (const d of dots) {
        if (now < d.start) continue;
        const u = Math.min(1, (now - d.start) / d.duration);
        const p = dotPathPoint(u);
        const x = CX + (p.x - CROSSING.x) * SCALE;
        const y = CY + (p.y - CROSSING.y) * SCALE;
        const op = dotOpacity(u) * edgeFade(x, y);
        if (op <= 0) continue;
        ctx!.globalAlpha = op;
        ctx!.beginPath();
        ctx!.arc(x, y, DOT_RADIUS_VB * d.radiusScale * SCALE, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

      // Paint everything drawn above with the gradient.
      ctx!.globalCompositeOperation = "source-in";
      ctx!.fillStyle = getGradient();
      ctx!.fillRect(0, 0, W, H);
      ctx!.globalCompositeOperation = "source-over";
    }

    function frame(now: number) {
      draw(now);
      raf = inView ? requestAnimationFrame(frame) : 0;
    }

    function spawnLoop() {
      if (inView && !document.hidden) {
        dots.push({
          start: performance.now(),
          duration: dotTravelMs(),
          radiusScale: 0.9 + Math.random() * 0.2,
        });
      }
      spawnTimer = window.setTimeout(spawnLoop, dotTravelMs() * DOT_STAGGER_RATIO);
    }

    // Cursor-following illumination of the dot grid, eased toward the pointer.
    let targetX: number | null = null;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let glowRaf = 0;
    let hideTimer = 0;

    function glowTick() {
      if (targetX !== null) {
        curX += (targetX - curX) * 0.14;
        curY += (targetY - curY) * 0.14;
        glow!.style.setProperty("--mx", `${curX}px`);
        glow!.style.setProperty("--my", `${curY}px`);
      }
      glowRaf = glow!.classList.contains("is-active") ? requestAnimationFrame(glowTick) : 0;
    }

    function onMouseMove(e: MouseEvent) {
      if (!inView) return;
      const rect = glow!.getBoundingClientRect();
      const first = targetX === null;
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      if (first) {
        curX = targetX;
        curY = targetY;
      }
      glow!.classList.add("is-active");
      if (!glowRaf) glowRaf = requestAnimationFrame(glowTick);
      clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => glow!.classList.remove("is-active"), 900);
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !raf && !reducedMotion) raf = requestAnimationFrame(frame);
    });

    layout();
    if (reducedMotion) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(frame);
      spawnLoop();
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }
    observer.observe(hero);

    const onResize = () => {
      layout();
      if (reducedMotion) draw(performance.now());
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glowRaf);
      clearTimeout(spawnTimer);
      clearTimeout(hideTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [heroRef, contentRef, titleRef, textRef]);

  return (
    <>
      <div className="home-hero__dots" aria-hidden />
      <div ref={glowRef} className="home-hero__dots-glow" aria-hidden />
      <div ref={stageRef} className="home-hero__stage" aria-hidden>
        <canvas ref={canvasRef} />
      </div>
      <div className="home-hero__fade" aria-hidden />
    </>
  );
}
