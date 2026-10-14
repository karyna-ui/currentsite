"use client";
import { useEffect, useRef } from "react";

// Line artwork from the "half circle" hero design: two hyperbola arms meeting
// in a lens, one filled vector shape authored at 1440 wide. Used behind the
// GPUs page closing CTA: the arms frame the copy and the lens sits below it.
// Dots travel down one arm, along the lens' lower edge and up the other.
const LINE_ART_D =
  "M97 240.542C97.0001 469.278 220.271 669.204 404.003 777.537C496.941 722.735 605.299 691.295 721 691.295C836.311 691.295 944.316 722.57 1037 777.099C1220.75 668.513 1344 468.402 1344 239.502V0H1345V239.502C1345 468.57 1221.77 668.853 1037.98 777.677C1221.74 886.248 1345 1086.35 1345 1315.25V1555.8H1344V1315.25C1344 1086.52 1220.73 886.593 1037 778.26C945.142 832.423 838.225 863.766 724.042 864.489L720 864.502C604.688 864.502 496.683 833.225 404.003 778.696C220.248 887.282 97.0001 1087.4 97 1316.29V1555.8H96V1316.29C96.0001 1087.23 219.232 886.942 403.017 778.118C219.254 669.546 96.0001 469.447 96 240.542V0H97V240.542ZM721 692.295C605.683 692.295 497.673 723.577 404.99 778.116C497.414 832.383 605.072 863.502 720 863.502L724.035 863.489C837.837 862.769 944.411 831.584 1036.01 777.681C943.587 723.413 835.929 692.295 721 692.295Z";

const ART_W = 1440;
// Centre of the lens, in artwork coordinates.
const LENS = { x: 720.5, y: 777.9 };
// Lens width, so it can be kept legible on narrow screens.
const LENS_W = 633;

// Same gradient as the heroes.
const GRAD = { x1: 62.2555, y1: 1138.64, x2: 1756.28, y2: 1485.13 };
const GRAD_STOPS = [
  { offset: 0, color: "#2A19E1" },
  { offset: 0.2, color: "#594CE9" },
  { offset: 0.4, color: "#9087F0" },
  { offset: 0.6, color: "#E0DEF5" },
  { offset: 1, color: "#E0DEF5" },
];

const DOT_SPEED_PX_PER_S = 380;
const DOT_STAGGER_RATIO = 0.5;
const DOT_RADIUS_VB = 6;
const EDGE_FADE_PX = 60;

type Pt = { x: number; y: number };
type Dot = { start: number; duration: number; radiusScale: number };

// Dot path: left arm down to the lens, its lower edge, then up the right arm.
const BEZ_SEGS: Pt[][] = [
  [{ x: 97, y: 240.542 }, { x: 97.0001, y: 469.278 }, { x: 220.271, y: 669.204 }, { x: 404.003, y: 777.537 }],
  [{ x: 404.003, y: 777.537 }, { x: 496.683, y: 833.225 }, { x: 604.688, y: 864.502 }, { x: 720, y: 864.502 }],
  [{ x: 720, y: 864.502 }, { x: 838.225, y: 863.766 }, { x: 945.142, y: 832.423 }, { x: 1037, y: 777.099 }],
  [{ x: 1037, y: 777.099 }, { x: 1220.75, y: 668.513 }, { x: 1344, y: 468.402 }, { x: 1344, y: 239.502 }],
];

const PATH: Pt[] = BEZ_SEGS.reduce<Pt[]>((pts, [p0, p1, p2, p3]) => {
  for (let i = pts.length ? 1 : 0; i <= 60; i++) {
    const t = i / 60;
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    pts.push({
      x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
      y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
    });
  }
  return pts;
}, []);

const ARC = (() => {
  const dist = [0];
  for (let i = 1; i < PATH.length; i++) {
    dist.push(dist[i - 1] + Math.hypot(PATH[i].x - PATH[i - 1].x, PATH[i].y - PATH[i - 1].y));
  }
  return { dist, total: dist[dist.length - 1], N: PATH.length - 1 };
})();

function pointAt(s: number): Pt {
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
  return {
    x: PATH[i - 1].x + (PATH[i].x - PATH[i - 1].x) * t,
    y: PATH[i - 1].y + (PATH[i].y - PATH[i - 1].y) * t,
  };
}

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
function dotOpacity(u: number) {
  if (u < 0.14) return easeInOutSine(u / 0.14);
  if (u > 0.82) return easeInOutSine((1 - u) / 0.18);
  return 1;
}

type LensGraphicProps = {
  className?: string;
  // Distance from the bottom of the stage to the lens centre, in px.
  lensBottom: { mobile: number; desktop: number };
};

export function LensGraphic({ className, lensBottom }: LensGraphicProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (!stage || !cv || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const art = new Path2D(LINE_ART_D);
    const lineCv = document.createElement("canvas");
    let W = 0;
    let H = 0;
    let DPR = 1;
    let SCALE = 1;
    let CX = 0;
    let CY = 0;
    let gradient: CanvasGradient | null = null;
    let dots: Dot[] = [];
    let inView = false;
    let raf = 0;
    let spawnTimer = 0;

    const dotTravelMs = () => ((ARC.total * SCALE) / DOT_SPEED_PX_PER_S) * 1000;

    // Scale to the stage width (never past the artwork's own 1440), keeping
    // the lens at least ~340px wide on phones; centred, near the bottom.
    function resize() {
      const rect = stage!.getBoundingClientRect();
      // Capped at 1.5x: full-size canvases repainted every frame; 2x on Retina
      // quadrupled the work for little visible gain on thin lines.
      DPR = Math.min(window.devicePixelRatio || 1, 1.5);
      W = rect.width;
      H = rect.height;
      cv!.width = Math.round(W * DPR);
      cv!.height = Math.round(H * DPR);
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
      SCALE = Math.max(Math.min(1, W / ART_W), Math.min(1, 340 / LENS_W));
      CX = W / 2;
      CY = H - (W >= 800 ? lensBottom.desktop : lensBottom.mobile);
      gradient = null;

      // Line art rendered once per size: thinned slightly at full size,
      // thickened to ~1px when scaled down so it doesn't vanish.
      lineCv.width = cv!.width;
      lineCv.height = cv!.height;
      const c = lineCv.getContext("2d")!;
      c.setTransform(DPR, 0, 0, DPR, 0, 0);
      c.clearRect(0, 0, W, H);
      c.save();
      c.translate(CX, CY);
      c.scale(SCALE, SCALE);
      c.translate(-LENS.x, -LENS.y);
      c.fillStyle = "#fff";
      c.fill(art);
      if (SCALE < 0.95) {
        c.strokeStyle = "#fff";
        c.lineWidth = 1 / SCALE - 1;
        c.stroke(art);
      } else {
        c.globalCompositeOperation = "destination-out";
        c.lineWidth = 0.3;
        c.stroke(art);
      }
      c.restore();

      const now = performance.now();
      const tNew = dotTravelMs();
      for (const d of dots) {
        const u = Math.min(1, (now - d.start) / d.duration);
        d.duration = tNew;
        d.start = now - u * tNew;
      }
    }

    function edgeFade(px: number, py: number) {
      if (px < -EDGE_FADE_PX || px > W + EDGE_FADE_PX) return 0;
      if (py < -EDGE_FADE_PX || py > H + EDGE_FADE_PX) return 0;
      let f = 1;
      if (px < 0) f = Math.min(f, 1 + px / EDGE_FADE_PX);
      if (px > W) f = Math.min(f, 1 - (px - W) / EDGE_FADE_PX);
      if (py < 0) f = Math.min(f, 1 + py / EDGE_FADE_PX);
      if (py > H) f = Math.min(f, 1 - (py - H) / EDGE_FADE_PX);
      return Math.max(0, f);
    }

    function getGradient() {
      if (gradient) return gradient;
      gradient = ctx!.createLinearGradient(
        CX + (GRAD.x1 - LENS.x) * SCALE,
        CY + (GRAD.y1 - LENS.y) * SCALE,
        CX + (GRAD.x2 - LENS.x) * SCALE,
        CY + (GRAD.y2 - LENS.y) * SCALE
      );
      for (const s of GRAD_STOPS) gradient.addColorStop(s.offset, s.color);
      return gradient;
    }

    function draw(now: number) {
      if (W <= 0) return;
      ctx!.setTransform(1, 0, 0, 1, 0, 0);
      ctx!.clearRect(0, 0, cv!.width, cv!.height);
      ctx!.drawImage(lineCv, 0, 0);
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx!.fillStyle = "#fff";

      dots = dots.filter((d) => now < d.start + d.duration);
      for (const d of dots) {
        if (now < d.start) continue;
        const u = Math.min(1, (now - d.start) / d.duration);
        const p = pointAt(u);
        const x = CX + (p.x - LENS.x) * SCALE;
        const y = CY + (p.y - LENS.y) * SCALE;
        const op = dotOpacity(u) * edgeFade(x, y);
        if (op <= 0) continue;
        ctx!.globalAlpha = op;
        ctx!.beginPath();
        ctx!.arc(x, y, DOT_RADIUS_VB * d.radiusScale * Math.max(SCALE, 0.75), 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;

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

    // Only animate while the footer is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !raf && !reducedMotion) raf = requestAnimationFrame(frame);
    });

    resize();
    draw(performance.now());
    if (!reducedMotion) spawnLoop();
    observer.observe(stage);

    const onResize = () => {
      resize();
      draw(performance.now());
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(spawnTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [lensBottom.mobile, lensBottom.desktop]);

  return (
    <div ref={stageRef} className={className} aria-hidden>
      <canvas ref={canvasRef} />
    </div>
  );
}
