"use client";
import { type RefObject, useEffect, useRef } from "react";

// Spinning wireframe globe from the "rotating globe" design: 14 meridians with
// depth-faded opacity, a slight tilt toward the viewer and a pole axis with a
// fading stub above the north pole. Centred, sitting on the top edge of
// `anchorRef` (the translucent copy bar), which hides/blurs its lower part.
const MERIDIANS = 14;
const TILT = (4 * Math.PI) / 180;
const SPEED = 0.13; // rad/s
const COLOR_LIGHT = "89,76,233"; // #594CE9
const COLOR_DARK = "164,156,243"; // lighter on the dark theme

type GlobeGraphicProps = {
  className?: string;
  anchorRef: RefObject<HTMLElement | null>;
};

export function GlobeGraphic({ className, anchorRef }: GlobeGraphicProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (!stage || !cv || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let R = 300;
    let GX = 0;
    let GY = 0;
    let inView = false;
    let raf = 0;
    let t0: number | null = null;
    const P = { x: 0, y: 0, z: 0 };

    // As in the design: the radius is a share of the width, capped so the
    // globe fits between the stage top and the bar; its centre sits just
    // above the bar (higher on phones).
    function resize() {
      const rect = stage!.getBoundingClientRect();
      // Capped at 1.5x: full-size canvases repainted every frame; 2x on Retina
      // quadrupled the work for little visible gain on thin lines.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = rect.width;
      H = rect.height;
      cv!.width = Math.round(W * dpr);
      cv!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const anchor = anchorRef.current;
      const barTop = anchor ? anchor.getBoundingClientRect().top - rect.top : H;
      const desktop = W >= 800;
      const frac = desktop ? 0.274 : 0.42;
      const lift = desktop ? 0.03 : 0.22;
      R = Math.max(40, Math.min(Math.min(W, 1440) * frac, (barTop - 32) / (1 + lift + 0.18)));
      GX = W / 2;
      GY = barTop - R * lift;
    }

    function project(lat: number, lon: number, theta: number) {
      const cl = Math.cos(lat);
      const x = cl * Math.sin(lon + theta);
      const z = cl * Math.cos(lon + theta);
      const y = Math.sin(lat);
      const y2 = y * Math.cos(TILT) - z * Math.sin(TILT);
      const z2 = y * Math.sin(TILT) + z * Math.cos(TILT);
      P.x = GX + x * R;
      P.y = GY - y2 * R;
      P.z = z2;
    }

    // Each meridian in short segments whose opacity follows depth (back faint,
    // front strong) with a smooth ramp across the limb.
    function meridian(lon: number, theta: number, rgb: string) {
      let px = 0;
      let py = 0;
      let pz = 0;
      for (let d = -90; d <= 90; d += 2) {
        project((d * Math.PI) / 180, lon, theta);
        if (d > -90) {
          const z = (P.z + pz) / 2;
          const u = Math.min(1, Math.max(0, (z + 0.35) / 0.7));
          const k = u * u * (3 - 2 * u);
          ctx!.strokeStyle = `rgba(${rgb},${0.22 + (0.95 - 0.22) * k})`;
          ctx!.beginPath();
          ctx!.moveTo(px, py);
          ctx!.lineTo(P.x, P.y);
          ctx!.stroke();
        }
        px = P.x;
        py = P.y;
        pz = P.z;
      }
    }

    function draw(t: number) {
      if (W <= 0) return;
      const rgb = document.documentElement.dataset.theme === "dark" ? COLOR_DARK : COLOR_LIGHT;
      const theta = t * SPEED;
      ctx!.clearRect(0, 0, W, H);
      ctx!.lineWidth = 1.1;
      ctx!.lineCap = "butt";
      for (let i = 0; i < MERIDIANS; i++) meridian((i / MERIDIANS) * Math.PI * 2, theta, rgb);

      // Axis through the poles, with a stub above the north pole fading out.
      project(Math.PI / 2, 0, theta);
      const nx = P.x;
      const ny = P.y;
      project(-Math.PI / 2, 0, theta);
      const sy = P.y;
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = `rgba(${rgb},0.6)`;
      ctx!.beginPath();
      ctx!.moveTo(nx, ny);
      ctx!.lineTo(nx, sy);
      ctx!.stroke();
      const stubTop = ny - R * 0.18;
      const g = ctx!.createLinearGradient(0, ny, 0, stubTop);
      g.addColorStop(0, `rgba(${rgb},0.6)`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx!.strokeStyle = g;
      ctx!.beginPath();
      ctx!.moveTo(nx, ny);
      ctx!.lineTo(nx, stubTop);
      ctx!.stroke();
    }

    function frame(now: number) {
      if (t0 === null) t0 = now;
      draw((now - t0) / 1000);
      raf = inView ? requestAnimationFrame(frame) : 0;
    }

    // Only spin while on screen.
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !raf && !reducedMotion) raf = requestAnimationFrame(frame);
    });

    resize();
    draw(0);
    observer.observe(stage);

    const onResize = () => {
      resize();
      draw(reducedMotion || t0 === null ? 0 : (performance.now() - t0) / 1000);
    };
    window.addEventListener("resize", onResize);
    // The bar's height changes with its copy (fonts, wrapping).
    const sizeObserver = new ResizeObserver(onResize);
    if (anchorRef.current) sizeObserver.observe(anchorRef.current);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      sizeObserver.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [anchorRef]);

  return (
    <div ref={stageRef} className={className} aria-hidden>
      <canvas ref={canvasRef} />
    </div>
  );
}
