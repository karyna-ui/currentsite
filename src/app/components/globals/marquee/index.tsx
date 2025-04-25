"use client";

import useBreakpoints from "@/hooks/useBreakpoints";
import { useFrame } from "@/hooks/useFrame";
import { useLenis } from "@/libs/lenis";
import { ReactNode, useRef } from "react";
import { useIntersectionObserver } from "usehooks-ts";
import "./style.scss";

interface MarqueeProps {
  children: ReactNode;
  repeat?: number;
  speed?: number;
  reverse?: boolean;
}

export function Marquee({
  children,
  repeat = 2,
  speed = 0.02,
  reverse = false,
}: MarqueeProps) {
  const isDesktop = useBreakpoints();
  const elementRef = useRef<HTMLDivElement[]>([]);
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.5,
  });

  const lenis = useLenis();
  const transform = useRef(0);

  const update = (_: unknown, delta: number) => {
    if (!isIntersecting) return;
    if (isNaN(transform.current)) transform.current = 0;

    let adjSpeed = speed;
    const velocity = lenis?.velocity || 0;

    if (isDesktop) {
      adjSpeed *= 1 + Math.abs(velocity / 10);
    }

    let newTransform = transform.current;
    if (reverse) {
      newTransform -= delta * adjSpeed;
    } else {
      newTransform += delta * adjSpeed;
    }

    const { width } = elementRef.current[0].getBoundingClientRect();
    transform.current = newTransform % width;

    elementRef.current.forEach((el) => {
      el.style.transform = `translate3d(${-transform.current}px,0,0)`;
    });
  };

  useFrame(() => update(undefined, 16.67), 1); // 16.67ms is roughly one frame at 60fps

  return (
    <div ref={ref} className={`marquee ${reverse ? "reverse" : ""}`}>
      {[...Array(repeat)].map((_, i) => (
        <div
          ref={(el) => {
            if (el) {
              elementRef.current[i] = el;
            }
          }}
          key={i}
          className="inner"
        >
          {children}
        </div>
      ))}
    </div>
  );
}
