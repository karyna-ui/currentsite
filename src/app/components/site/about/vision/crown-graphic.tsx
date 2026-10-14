"use client";
import { useEffect, useRef } from "react";

// Spinning wire "crown" from the GPU footer design: a ring of spokes meeting
// at a vertex, dropped to a mirrored ring below, drawn in 3D on a canvas.
//   - Idle: a slow pendulum swing with a drift, so it never visibly loops.
//   - Pointer parallax: the cursor nudges the spin and camera tilt.
//   - Drag to spin, with inertia that hands back to the pendulum.
//   - Entrance: spokes draw out of the vertex when the block scrolls in.
// Paused while off screen; a still frame for reduced motion.

const N = 14; // ring points
const COLOR = "#594CE9";
const ELEV0 = (17 * Math.PI) / 180; // base camera elevation
const DROP3D = 1.18; // distance between the two vertices, in ring radii
const ENTRANCE_MS = 1400;

const ease = (u: number) => 1 - Math.pow(1 - u, 3);

export function CrownGraphic({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    const ctx = cv?.getContext("2d");
    if (!stage || !cv || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let R = 100;
    let CX = 0;
    let CY = 0;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      // Capped at 1.5x: full-size canvases repainted every frame; 2x on Retina
      // quadrupled the work for little visible gain on thin lines.
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = rect.width;
      H = rect.height;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // The shape spans ~2R wide and ~1.9R tall (ring tilt + drop + the
      // dashed axis); fit it inside the box and centre it.
      R = Math.min((W / 2) * 0.82, H / 2.05);
      CX = W / 2;
      CY = H / 2 - 0.57 * R;
    };

    // State
    let yaw = 0;
    let yawVel = 0;
    let mx = 0;
    let my = 0;
    let pmx = 0;
    let pmy = 0;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let idleBlend = 1;

    const P = { x: 0, y: 0, z: 0 };
    const project = (px: number, py: number, pz: number, th: number, elev: number) => {
      // Rotate about Y, then tilt the camera about X.
      const x = px * Math.cos(th) + pz * Math.sin(th);
      const z = -px * Math.sin(th) + pz * Math.cos(th);
      const y2 = py * Math.cos(elev) - z * Math.sin(elev);
      const z2 = py * Math.sin(elev) + z * Math.cos(elev);
      P.x = CX + x * R;
      P.y = CY - y2 * R;
      P.z = z2;
    };

    const draw = (t: number, dtMs: number, entrance: number) => {
      ctx.clearRect(0, 0, W, H);
      const idle = 0.62 * Math.sin(t * 0.42) + 0.16 * Math.sin(t * 0.13 + 1.7) + t * 0.03;
      if (!dragging) {
        yaw += yawVel;
        yawVel *= 0.94;
        if (Math.abs(yawVel) < 0.0005) idleBlend = Math.min(1, idleBlend + dtMs / 2600);
      }
      pmx += (mx - pmx) * 0.06;
      pmy += (my - pmy) * 0.06;
      const th = yaw + idle * idleBlend + pmx * 0.28;
      const elev = ELEV0 + pmy * 0.11;

      const e = Math.min(1, entrance);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Ring points, back to front for depth alpha.
      const pts: { x: number; y: number; z: number; i: number }[] = [];
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        project(Math.cos(a), 0, Math.sin(a), th, elev);
        pts.push({ x: P.x, y: P.y, z: P.z, i });
      }
      pts.sort((p, q) => p.z - q.z);

      const clamp = (v: number) => ease(Math.min(1, Math.max(0, v)));
      const spokeE = (i: number) => clamp(e * 1.6 - (i / N) * 0.6);
      const dropE = (i: number) => clamp(e * 1.9 - 0.45 - (i / N) * 0.5);
      const botE = (i: number) => clamp(e * 2.2 - 0.95 - (i / N) * 0.5);

      project(0, 0, 0, th, elev);
      const vx = P.x;
      const vy = P.y;
      project(0, -DROP3D, 0, th, elev);
      const bx = P.x;
      const by = P.y;

      ctx.strokeStyle = COLOR;
      for (const p of pts) {
        const depth = (p.z + 1) / 2; // 0 back .. 1 front
        ctx.lineWidth = 1 + depth * 0.5;
        ctx.globalAlpha = 0.28 + depth * 0.62;
        const se = spokeE(p.i);
        const de = dropE(p.i);
        if (se > 0) {
          ctx.beginPath();
          ctx.moveTo(vx, vy);
          ctx.lineTo(vx + (p.x - vx) * se, vy + (p.y - vy) * se);
          ctx.stroke();
        }
        if (de > 0) {
          const a2 = (p.i / N) * Math.PI * 2;
          project(Math.cos(a2), -DROP3D, Math.sin(a2), th, elev);
          const qx = P.x;
          const qy = P.y;
          const be = botE(p.i);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + (qy - p.y) * de);
          ctx.stroke();
          // Mirrored spoke: bottom ring point back to the bottom vertex.
          if (be > 0) {
            ctx.beginPath();
            ctx.moveTo(qx, qy);
            ctx.lineTo(qx + (bx - qx) * be, qy + (by - qy) * be);
            ctx.stroke();
          }
        }
      }
      // Dashed axis through both vertices, and a dot between them.
      ctx.globalAlpha = 0.5 * e;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.moveTo(vx, vy - R * 0.2);
      ctx.lineTo(bx, by + R * 0.2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = COLOR;
      ctx.globalAlpha = 0.9 * e;
      ctx.beginPath();
      ctx.arc((vx + bx) / 2, (vy + by) / 2, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    // Pointer: parallax anywhere over the stage, drag to spin. touch-action
    // (in the stylesheet) keeps vertical page scrolling working on phones.
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      yawVel = 0;
      stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dt = Math.max(1, now - lastT);
      const d = (dx / R) * 0.9;
      yaw += d;
      yawVel = (d / dt) * 16;
      lastX = e.clientX;
      lastT = now;
      idleBlend = 0;
    };
    const onUp = () => {
      dragging = false;
      stage.classList.remove("is-dragging");
    };
    const onLeave = () => {
      mx = 0;
      my = 0;
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      draw(0, 0, 1);
      return () => window.removeEventListener("resize", resize);
    }

    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);
    stage.addEventListener("pointerleave", onLeave);

    // Run only while on screen; the entrance starts the first time it is.
    let raf = 0;
    let visible = false;
    let started: number | null = null;
    let clock = 0; // animation time, paused while hidden
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      clock += dt;
      if (started === null) started = clock;
      if (W > 0) draw(clock / 1000, dt, (clock - started) / ENTRANCE_MS);
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !visible) {
          visible = true;
          stage.classList.add("is-in");
          last = performance.now();
          raf = requestAnimationFrame(frame);
        } else if (!entry.isIntersecting && visible) {
          visible = false;
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(stage);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={stageRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
