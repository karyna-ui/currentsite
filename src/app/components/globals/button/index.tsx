"use client";
import { ButtonType } from "@/libs/types/const";
import { TDuration, TEase } from "@/libs/types/gsap";
import gsap from "gsap/all";
import { useEffect, useRef } from "react";
import { A } from "../a-div";
import "./style.scss";

type ButtonProps = {
  label: string;
  type?: ButtonType;
  small?: boolean;
  href?: string;
};

const SYMBOLS = " %&_#{}- 0192837465 ";

export function Button({
  label,
  href,
  type = ButtonType.PRIMARY,
  small = false,
}: ButtonProps) {
  const textRef = useRef<HTMLSpanElement>(null);
  const pinsRef = useRef<HTMLDivElement[]>([]);
  const tl = useRef<GSAPTimeline | null>(null);

  const handleMouseEnter = () => {
    if (textRef.current) {
      tl.current?.progress(0).play();
      gsap.to(textRef.current, {
        duration: TDuration.MEDIUM,
        scrambleText: {
          text: label,
          chars: SYMBOLS,
        },
      });
    }
  };

  useEffect(() => {
    tl.current = gsap.timeline({ paused: true });

    tl.current.to(gsap.utils.shuffle(pinsRef.current), {
      duration: TDuration.SHORT,
      ease: TEase.ROUGH_FAST,
      opacity: 0,
      repeat: 1,
      yoyo: true,
      stagger: 0.05,
    });

    return () => {
      tl.current?.kill();
    };
  }, []);

  return (
    <A href={href}>
      <button
        className={`button ${type} ${small ? "small" : ""}`}
        onMouseEnter={handleMouseEnter}
      >
        <div className="pin fill-a">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              ref={(el: HTMLDivElement | null) => {
                if (el) pinsRef.current.push(el);
              }}
            />
          ))}
        </div>
        <div className="content">
          <span>{label}</span>
          <span ref={textRef}>{label}</span>
        </div>
      </button>
    </A>
  );
}

