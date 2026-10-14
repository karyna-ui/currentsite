"use client";
import { type RefObject, useEffect, useRef } from "react";
import { ART_H, ART_W, CROSSING, GRAD, GRAD_STOPS, LINE_ART_D, POLYLINE } from "./art";

type Pt = { x: number; y: number };
type Dot = { start: number; duration: number; radiusScale: number };

const EDGE_FADE_PX = 90;
const DOT_SPEED_PX_PER_S = 380;
const DOT_STAGGER_RATIO = 0.5;
const DOT_RADIUS_VB = 6;
const REVEAL_MS = 2600;
// Below this width the crossing re-anchors near the right edge and lower
// down, leaving the upper-left quadrant clear for the stacked copy.
const NARROW_MAX = 820;
// Clearance between "For All" and the line work.
const TAIL_GAP = 32;
// Design-space y of the curve's flat top arm.
const FLAT_TOP_Y = 311;

// Arc-length table so dots move at constant on-screen speed.
const ARC = (() => {
  const dist = [0];
  for (let i = 1; i < POLYLINE.length; i++) {
    const a = POLYLINE[i - 1];
    const b = POLYLINE[i];
    dist.push(dist[i - 1] + Math.hypot(b.x - a.x, b.y - a.y));
  }
  return { dist, total: dist[dist.length - 1], N: POLYLINE.length - 1 };
})();

function pointAtArc(target: number): Pt {
  target = Math.max(0, Math.min(ARC.total, target));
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
  const p0 = POLYLINE[i - 1];
  const p1 = POLYLINE[i];
  return { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t };
}

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const easeInSine = (t: number) => 1 - Math.cos((t * Math.PI) / 2);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function dotOpacity(u: number) {
  if (u < 0.14) return easeInOutSine(u / 0.14);
  if (u > 0.82) return easeInOutSine((1 - u) / 0.18);
  return 1;
}

type AboutHeroGraphicProps = {
  heroRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
  titleRef: RefObject<HTMLElement | null>;
  tailRef: RefObject<HTMLElement | null>;
  subRef: RefObject<HTMLElement | null>;
};

export function AboutHeroGraphic({
  heroRef,
  contentRef,
  titleRef,
  tailRef,
  subRef,
}: AboutHeroGraphicProps) {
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
    const revealStart = performance.now();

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
    // hero, keeping the crossing at the same relative position (re-anchored
    // on narrow screens).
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
      if (W <= NARROW_MAX) {
        CX = W * 0.92;
        CY = H * 0.62;
      } else {
        CX = W * (CROSSING.x / ART_W);
        CY = H * (CROSSING.y / ART_H);
      }
      visLeft = heroRect.left - rect.left;
      visTop = heroRect.top - rect.top;
      visRight = visLeft + heroRect.width;
      visBottom = visTop + heroRect.height;
      gradient = null;
    }

    // "For All" sits past the vertical line, clear of the curve; when there's
    // no room it stacks as a third headline row.
    function layoutTail() {
      const tail = tailRef.current;
      const wrap = tail?.parentElement;
      if (!tail || !wrap) return;
      tail.classList.remove("is-stacked");
      tail.style.left = "";
      if (hero!.getBoundingClientRect().width <= NARROW_MAX) return; // CSS stacks it
      const wrapRect = wrap.getBoundingClientRect();
      const tr = tail.getBoundingClientRect();
      // Artwork coordinates -> screen coordinates.
      const sr = stage!.getBoundingClientRect();
      const toSX = (x: number) => sr.left + CX + (x - CROSSING.x) * SCALE;
      const toSY = (y: number) => sr.top + CY + (y - CROSSING.y) * SCALE;
      let maxX = toSX(CROSSING.x);
      for (const p of POLYLINE) {
        const sx = toSX(p.x);
        const sy = toSY(p.y);
        if (sy >= tr.top - TAIL_GAP && sy <= tr.bottom + TAIL_GAP && sx > maxX) maxX = sx;
      }
      const requiredLeft = maxX + TAIL_GAP;
      const fits =
        requiredLeft + tr.width <= wrapRect.right - 8 && toSY(FLAT_TOP_Y) <= tr.top - TAIL_GAP;
      if (!fits) {
        tail.classList.add("is-stacked");
        return;
      }
      if (tr.left < requiredLeft) tail.style.left = `${requiredLeft - wrapRect.left}px`;
    }

    // Anchor the copy to the horizontal line: headline ending one row above
    // it and the subcopy just below (desktop), or the whole stack above it
    // (narrow). The headline shrinks if it can't fit under the header.
    function layoutText() {
      const content = contentRef.current;
      const h1 = titleRef.current;
      const sub = subRef.current;
      const tail = tailRef.current;
      if (!content || !h1 || !sub) return;
      const heroRect = hero!.getBoundingClientRect();
      const headerH = Math.abs(parseFloat(getComputedStyle(hero!).marginTop)) || 80;
      const PAD = 16;
      const lineY = CY;
      const narrow = heroRect.width <= NARROW_MAX;

      content.style.removeProperty("--h1-size");
      const natural = parseFloat(getComputedStyle(h1).fontSize);
      const h1Rows = (fs: number) => Math.max(1, Math.round(h1.getBoundingClientRect().height / fs));
      const setSize = (fs: number) => content.style.setProperty("--h1-size", `${fs}px`);

      if (!narrow) {
        let fs = natural;
        // Two passes: the row count can drop once the size shrinks.
        for (let pass = 0; pass < 2; pass++) {
          setSize(fs);
          layoutTail();
          const rows = h1Rows(fs) + (tail?.classList.contains("is-stacked") ? 1 : 0);
          fs = Math.min(natural, (lineY - headerH - PAD) / (rows + 1));
        }
        setSize(fs);
        layoutTail();
        const rows = h1Rows(fs) + (tail?.classList.contains("is-stacked") ? 1 : 0);
        content.style.top = `${Math.max(headerH + PAD, lineY - fs - rows * fs)}px`;
        sub.style.top = `${lineY + Math.max(40, fs * 0.8)}px`;
        layoutTail();
      } else {
        layoutTail();
        const subH = sub.getBoundingClientRect().height;
        let fs = natural;
        for (let pass = 0; pass < 2; pass++) {
          setSize(fs);
          const rows = h1Rows(fs) + 1;
          fs = Math.min(natural, (lineY - headerH - PAD - subH) / (rows + 0.6 + 1));
        }
        setSize(fs);
        const rows = h1Rows(fs) + 1;
        const top = Math.max(headerH + PAD, lineY - fs - (rows * fs + 0.6 * fs + subH));
        content.style.top = `${top}px`;
        sub.style.top = `${top + rows * fs + 0.6 * fs}px`;
      }
    }

    function layout() {
      resize();
      layoutText();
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

    // On load the real artwork is revealed through a growing clip: the curve
    // sweeps along its length, the vertical line drops in from the top and
    // the horizontal line sweeps left to right.
    function drawArt(now: number) {
      const t = reducedMotion ? 1 : Math.min(1, Math.max(0, (now - revealStart) / REVEAL_MS));
      ctx!.save();
      ctx!.translate(CX, CY);
      ctx!.scale(SCALE, SCALE);
      ctx!.translate(-CROSSING.x, -CROSSING.y);
      if (t < 1) {
        const MARGIN = 60;
        const top = CROSSING.y + (0 - CY) / SCALE - MARGIN;
        const bottom = CROSSING.y + (H - CY) / SCALE + MARGIN;
        const left = CROSSING.x + (0 - CX) / SCALE - MARGIN;
        const right = CROSSING.x + (W - CX) / SCALE + MARGIN;
        const e = easeInOutCubic(t);
        const eV = easeInOutCubic(Math.max(0, (t - 0.08) / 0.92));
        const curveArc = e * ARC.total;
        const hLead = left + e * (right - left);
        const vLead = top + eV * (bottom - top);
        const R = 34;
        const STEP = 10;
        ctx!.beginPath();
        const steps = Math.max(1, Math.ceil(curveArc / STEP));
        for (let i = 0; i <= steps; i++) {
          const p = pointAtArc((curveArc * i) / steps);
          ctx!.moveTo(p.x + R, p.y);
          ctx!.arc(p.x, p.y, R, 0, Math.PI * 2);
        }
        for (let y = top; y <= vLead; y += STEP) {
          ctx!.moveTo(CROSSING.x + R, y);
          ctx!.arc(CROSSING.x, y, R, 0, Math.PI * 2);
        }
        for (let x = left; x <= hLead; x += STEP) {
          ctx!.moveTo(x + R, CROSSING.y);
          ctx!.arc(x, CROSSING.y, R, 0, Math.PI * 2);
        }
        ctx!.clip();
      }
      ctx!.fill(art);
      ctx!.restore();
    }

    function draw(now: number) {
      if (W <= 0) return;
      ctx!.clearRect(0, 0, W, H);
      ctx!.fillStyle = "#fff";
      ctx!.globalAlpha = 1;
      drawArt(now);

      dots = dots.filter((d) => now < d.start + d.duration);
      for (const d of dots) {
        if (now < d.start) continue;
        // Drift in along the flat approach, then pick up speed up the curve.
        const u = Math.min(1, (now - d.start) / d.duration);
        const p = pointAtArc((u * 0.15 + easeInSine(u) * 0.85) * ARC.total);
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
  }, [heroRef, contentRef, titleRef, tailRef, subRef]);

  return (
    <>
      <div className="about-hero__dots" aria-hidden />
      <div ref={glowRef} className="about-hero__dots-glow" aria-hidden />
      <div ref={stageRef} className="about-hero__stage" aria-hidden>
        <canvas ref={canvasRef} />
      </div>
      <div className="about-hero__fade" aria-hidden />
    </>
  );
}
