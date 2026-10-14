"use client";
import { type RefObject, useEffect, useRef } from "react";
import { ART_H, ART_W, CROSSING, GRAD, GRAD_STOPS, LINE_ART_D, POLYLINE_RIGHT } from "./art";

type Pt = { x: number; y: number };
type Dot = { start: number; duration: number; radiusScale: number };

const TEXT_GAP = 44;
const EDGE_FADE_PX = 90;
const DOT_SPEED_PX_PER_S = 380;
const DOT_STAGGER_RATIO = 0.5;
const DOT_RADIUS_VB = 6;

// Full left-to-right dot path: the sampled right arm mirrored through the
// vertex for the left arm, so dots cross the whole curve.
const POLYLINE_FULL: Pt[] = POLYLINE_RIGHT.slice(1)
  .map((p) => ({ x: 2 * CROSSING.x - p.x, y: p.y }))
  .reverse()
  .concat(POLYLINE_RIGHT);

// Arc-length table so dots move at constant on-screen speed.
const ARC = (() => {
  const dist = [0];
  for (let i = 1; i < POLYLINE_FULL.length; i++) {
    const a = POLYLINE_FULL[i - 1];
    const b = POLYLINE_FULL[i];
    dist.push(dist[i - 1] + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return { dist, total: dist[dist.length - 1], N: POLYLINE_FULL.length - 1 };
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
  const p0 = POLYLINE_FULL[i - 1];
  const p1 = POLYLINE_FULL[i];
  return { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t };
}

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

function dotOpacity(u: number) {
  if (u < 0.14) return easeInOutSine(u / 0.14);
  if (u > 0.82) return easeInOutSine((1 - u) / 0.18);
  return 1;
}

type GpuHeroGraphicProps = {
  heroRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  textRef: RefObject<HTMLElement | null>;
};

export function GpuHeroGraphic({ heroRef, contentRef, titleRef, textRef }: GpuHeroGraphicProps) {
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
    const art = new Path2D(LINE_ART_D);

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

    // The artwork is authored edge to edge at 1440x900; cover-scale it to the
    // hero, keeping the vertex at the same relative position.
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
      SCALE = Math.max(W / ART_W, H / ART_H);
      CX = W * (CROSSING.x / ART_W);
      CY = H * (CROSSING.y / ART_H);
      visLeft = heroRect.left - rect.left;
      visTop = heroRect.top - rect.top;
      visRight = visLeft + heroRect.width;
      visBottom = visTop + heroRect.height;
      gradient = null;
    }

    // Shrink the headline/subcopy until the copy clears the vertex line.
    function fitText() {
      const h1 = titleRef.current;
      const sub = textRef.current;
      const content = contentRef.current;
      if (!h1 || !content) return;
      h1.style.fontSize = "";
      if (sub) sub.style.fontSize = "";
      const heroRect = hero!.getBoundingClientRect();
      const lineY = stage!.getBoundingClientRect().top - heroRect.top + CY;
      let fs = parseFloat(getComputedStyle(h1).fontSize);
      let sfs = sub ? parseFloat(getComputedStyle(sub).fontSize) : 0;
      let guard = 0;
      while (
        content.getBoundingClientRect().bottom - heroRect.top + TEXT_GAP > lineY &&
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
      gradient = ctx!.createLinearGradient(
        CX + (GRAD.x1 - CROSSING.x) * SCALE,
        CY + (GRAD.y1 - CROSSING.y) * SCALE,
        CX + (GRAD.x2 - CROSSING.x) * SCALE,
        CY + (GRAD.y2 - CROSSING.y) * SCALE
      );
      for (const s of GRAD_STOPS) gradient.addColorStop(s.offset, s.color);
      return gradient;
    }

    function draw(now: number) {
      if (W <= 0) return;
      ctx!.clearRect(0, 0, W, H);
      ctx!.fillStyle = "#fff";
      ctx!.globalAlpha = 1;

      ctx!.save();
      ctx!.translate(CX, CY);
      ctx!.scale(SCALE, SCALE);
      ctx!.translate(-CROSSING.x, -CROSSING.y);
      ctx!.fill(art);
      ctx!.restore();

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
      <div className="marketplace-hero__dots" aria-hidden />
      <div ref={glowRef} className="marketplace-hero__dots-glow" aria-hidden />
      <div ref={stageRef} className="marketplace-hero__stage" aria-hidden>
        <canvas ref={canvasRef} />
      </div>
      <div className="marketplace-hero__fade" aria-hidden />
    </>
  );
}
