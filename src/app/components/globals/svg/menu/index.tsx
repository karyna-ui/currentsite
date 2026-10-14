"use client";

import { ThemeContext } from "@/hooks/ThemeProvider";
import { TDuration, TEase } from "@/libs/types/gsap";
import clsx from "clsx";
import gsap from "gsap/all";
import { useContext, useEffect, useRef } from "react";
import "./style.scss";

export function Menu({
  callback,
  active = false,
}: {
  callback: () => void;
  active: boolean;
}) {
  const { theme } = useContext(ThemeContext);

  const r1 = useRef<SVGRectElement>(null);
  const r2 = useRef<SVGRectElement>(null);
  const c1 = useRef<SVGRectElement>(null);
  const c2 = useRef<SVGRectElement>(null);
  const g = useRef<SVGGElement>(null);
  const tl = useRef<GSAPTimeline | null>(null);
  const tlClose = useRef<GSAPTimeline | null>(null);

  const handleMouseEnter = () => {
    tl.current?.play();
  };

  const handleMouseLeave = () => {
    tl.current?.reverse();
  };

  const handleCloseMouseEnter = () => {
    tlClose.current?.play();
  };

  const handleCloseMouseLeave = () => {
    tlClose.current?.reverse();
  };

  useEffect(() => {
    const duration = TDuration.MEDIUM;
    const ease = TEase.IN_OUT;

    tl.current = gsap.timeline({ paused: true });

    tl.current.to(
      r1.current,
      {
        duration,
        ease,
        x: 13,
      },
      0
    );

    tl.current.to(
      c1.current,
      {
        duration,
        ease,
        y: 13,
      },
      0.025
    );

    tl.current.to(
      r2.current,
      {
        duration,
        ease,
        x: -13,
      },
      0.05
    );

    tl.current.to(
      c2.current,
      {
        duration,
        ease,
        y: -13,
      },
      0.075
    );

    tlClose.current = gsap.timeline({ paused: true });
    tlClose.current.set(g.current, {
      transformOrigin: "center",
    });
    tlClose.current.to(g.current, {
      duration,
      ease,
      rotate: 90,
    });

    return () => {
      tl.current?.kill();
      tlClose.current?.kill();
    };
  }, []);

  return (
    <>
      <svg
        className={clsx("svg-menu", { hidden: active })}
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={callback}
      >
        {/* Thin outline frame, as on the rest of the redesign. */}
        <rect className="svg-menu__frame" x="0.5" y="0.5" width="47" height="47" rx="6" />
        <rect
          ref={r1}
          x="13.791"
          y="13.7031"
          width="7.5"
          height="7.5"
          className={theme === "dark" ? "stroke-white" : "stroke-black"}
        />
        <rect
          ref={c1}
          x="26.709"
          y="13.7031"
          width="7.5"
          height="7.5"
          rx="3.75"
          className={theme === "dark" ? "stroke-white" : "stroke-black"}
        />
        <rect
          ref={c2}
          x="13.791"
          y="26.7969"
          width="7.5"
          height="7.5"
          rx="3.75"
          className={theme === "dark" ? "stroke-white" : "stroke-black"}
        />
        <rect
          ref={r2}
          x="26.709"
          y="26.7969"
          width="7.5"
          height="7.5"
          className={theme === "dark" ? "stroke-white" : "stroke-black"}
        />
      </svg>
      <svg
        className={clsx("svg-menu", { hidden: !active })}
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        onMouseEnter={handleCloseMouseEnter}
        onMouseLeave={handleCloseMouseLeave}
        onClick={callback}
      >
        <rect className="svg-menu__frame" x="0.5" y="0.5" width="47" height="47" rx="6" />
        <g ref={g}>
          <path
            d="M17 17l14 14M31 17L17 31"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="svg-menu__x"
          />
        </g>
      </svg>
    </>
  );
}
