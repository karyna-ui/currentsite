"use client";
import { ThemeContext } from "@/hooks/ThemeProvider";
import { TDuration, TEase } from "@/libs/types/gsap";
import gsap from "gsap/all";
import { useContext, useEffect, useRef } from "react";
import "./style.scss";

export function Menu() {
  const { toggleTheme, theme } = useContext(ThemeContext);

  const r1 = useRef<SVGRectElement>(null);
  const r2 = useRef<SVGRectElement>(null);
  const c1 = useRef<SVGRectElement>(null);
  const c2 = useRef<SVGRectElement>(null);
  const tl = useRef<GSAPTimeline | null>(null);

  const handleMouseEnter = () => {
    tl.current?.play();
  };

  const handleMouseLeave = () => {
    tl.current?.reverse();
  };

  useEffect(() => {
    const duration = TDuration.MEDIUM;
    const ease = TEase.IN_OUT;

    tl.current = gsap.timeline({ paused: true });

    /*
    tl.current.to([r1.current, c1.current, r2.current, c2.current], {
      duration: TDuration.SHORT,
      ease: TEase.ROUGH_FAST,
      opacity: 0.5,
      repeat: 1,
      yoyo: true,
    });
    */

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

    return () => {
      tl.current?.kill();
    };
  }, []);

  return (
    <svg
      className="svg-menu"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={toggleTheme}
    >
      <rect
        className={theme === "dark" ? "fill-lightgray/10" : "fill-darkgray/10"}
        width="48"
        height="48"
        rx="6"
        fill="#EEEEEE"
      />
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
  );
}
