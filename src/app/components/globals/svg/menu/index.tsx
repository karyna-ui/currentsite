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
        <rect
          className={
            theme === "dark" ? "fill-lightgray/10" : "fill-darkgray/10"
          }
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
        <rect width="48" height="48" rx="6" fill="#EEEEEE" fillOpacity="0.1" />
        <g ref={g}>
          <mask id="path-2-inside-1_10777_27121" fill="white">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M18.0832 13L12.9995 18.1212L18.9205 24.0859L13.17 29.8788L18.2537 35L24.0042 29.2071L29.7458 34.9911L34.8295 29.8699L29.0879 24.0859L35 18.1301L29.9163 13.0089L24.0042 18.9647L18.0832 13Z"
            />
          </mask>
          <path
            d="M12.9995 18.1212L12.2898 17.4167L11.5905 18.1212L12.2898 18.8257L12.9995 18.1212ZM18.0832 13L18.7929 12.2955L18.0832 11.5806L17.3735 12.2955L18.0832 13ZM18.9205 24.0859L19.6302 24.7904L20.3295 24.0859L19.6302 23.3814L18.9205 24.0859ZM13.17 29.8788L12.4603 29.1743L11.761 29.8788L12.4603 30.5833L13.17 29.8788ZM18.2537 35L17.544 35.7045L18.2537 36.4194L18.9634 35.7045L18.2537 35ZM24.0042 29.2071L24.7139 28.5026L24.0042 27.7877L23.2945 28.5026L24.0042 29.2071ZM29.7458 34.9911L29.0361 35.6956L29.7458 36.4106L30.4555 35.6956L29.7458 34.9911ZM34.8295 29.8699L35.5392 30.5744L36.2385 29.8699L35.5392 29.1654L34.8295 29.8699ZM29.0879 24.0859L28.3782 23.3814L27.6788 24.0859L28.3782 24.7904L29.0879 24.0859ZM35 18.1301L35.7097 18.8346L36.409 18.1301L35.7097 17.4256L35 18.1301ZM29.9163 13.0089L30.626 12.3044L29.9163 11.5894L29.2066 12.3044L29.9163 13.0089ZM24.0042 18.9647L23.2945 19.6692L24.0042 20.3841L24.7139 19.6692L24.0042 18.9647ZM13.7092 18.8257L18.7929 13.7045L17.3735 12.2955L12.2898 17.4167L13.7092 18.8257ZM19.6302 23.3814L13.7092 17.4167L12.2898 18.8257L18.2108 24.7904L19.6302 23.3814ZM13.8797 30.5833L19.6302 24.7904L18.2108 23.3814L12.4603 29.1743L13.8797 30.5833ZM18.9634 34.2955L13.8797 29.1743L12.4603 30.5833L17.544 35.7045L18.9634 34.2955ZM23.2945 28.5026L17.544 34.2955L18.9634 35.7045L24.7139 29.9116L23.2945 28.5026ZM30.4555 34.2866L24.7139 28.5026L23.2945 29.9116L29.0361 35.6956L30.4555 34.2866ZM34.1198 29.1654L29.0361 34.2866L30.4555 35.6956L35.5392 30.5744L34.1198 29.1654ZM28.3782 24.7904L34.1198 30.5744L35.5392 29.1654L29.7976 23.3814L28.3782 24.7904ZM34.2903 17.4256L28.3782 23.3814L29.7976 24.7904L35.7097 18.8346L34.2903 17.4256ZM29.2066 13.7134L34.2903 18.8346L35.7097 17.4256L30.626 12.3044L29.2066 13.7134ZM24.7139 19.6692L30.626 13.7134L29.2066 12.3044L23.2945 18.2602L24.7139 19.6692ZM17.3735 13.7045L23.2945 19.6692L24.7139 18.2602L18.7929 12.2955L17.3735 13.7045Z"
            className={theme === "dark" ? "fill-white" : "fill-black"}
            mask="url(#path-2-inside-1_10777_27121)"
          />
        </g>
      </svg>
    </>
  );
}
