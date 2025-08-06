"use client";

import { ButtonType } from "@/libs/types/const";
import { TDuration, TEase } from "@/libs/types/gsap";
import clsx from "clsx";
import gsap from "gsap/all";
import { forwardRef, useEffect, useRef } from "react";
import { A } from "../a-div";
import { VectorGraphic } from "../vector-graphic";
import "./style.scss";

type ButtonProps = {
  label: string;
  type?: ButtonType;
  big?: boolean;
  small?: boolean;
  tiny?: boolean;
  href?: string;
  icon?: string;
  className?: string;
  callback?: () => void;
  buttonClassName?: string;
};

// let isCancelled = false;

export const Button = forwardRef<HTMLDivElement, ButtonProps>(
  (
    {
      label,
      href,
      type = ButtonType.PURPLE,
      small = false,
      tiny = false,
      big = false,
      icon,
      callback,
      className,
      buttonClassName,
    },
    ref
  ) => {
    const textRefNormal = useRef<HTMLSpanElement>(null);
    const textRefHover = useRef<HTMLSpanElement>(null);
    const pinsRef = useRef<HTMLDivElement[]>([]);
    const tl = useRef<GSAPTimeline | null>(null);

    const handleMouseEnter = () => {
      tl.current?.progress(0).play();
    };

    const handleMouseLeave = () => {
      tl.current?.reverse();
    };

    useEffect(() => {
      // if (isCancelled) return;
      tl.current = gsap.timeline({ paused: true });

      const duration = TDuration.MEDIUM;
      const ease = TEase.IN_OUT;

      tl.current.to(textRefNormal.current, { duration, ease, y: "-100%" }, 0);
      tl.current.to(textRefHover.current, { duration, ease, y: 0 }, 0);

      if (type !== ButtonType.TINY_PURPLE && type !== ButtonType.TINY_BLACK) {
        pinsRef.current.forEach((pin, _i) => {
          let x = 0;
          let y = 0;

          switch (_i) {
            case 0:
              x = -14;
              y = -14;
              break;
            case 1:
              x = 14;
              y = -14;
              break;
            case 2:
              x = -14;
              y = 14;
              break;
            case 3:
              x = 14;
              y = 14;
              break;
          }
          tl.current?.to(pin, { duration, ease, x, y }, 0);
        });
      }

      return () => {
        // isCancelled = true;
        tl.current?.revert();
        tl.current?.kill();
      };
    }, []);

    return (
      <A
        role="button"
        href={href}
        className={className}
        tabIndex={href ? undefined : 0}
      >
        <div
          ref={ref}
          className={clsx(
            "button",
            type,
            small && "small",
            tiny && "tiny",
            icon && "icon",
            buttonClassName
          )}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={callback ? () => callback() : undefined}
        >
          {type !== ButtonType.TINY_PURPLE &&
            type !== ButtonType.TINY_BLACK && (
              <div className="fill-a">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    ref={(el: HTMLDivElement | null) => {
                      if (el) pinsRef.current[i] = el;
                    }}
                  />
                ))}
              </div>
            )}
          {icon && (
            <div className="icon">
              <VectorGraphic svg={icon} />
            </div>
          )}
          <div className={clsx("content", big && "big")}>
            <span ref={textRefNormal}>{label}</span>
            <span ref={textRefHover}>{label}</span>
          </div>
        </div>
      </A>
    );
  }
);

Button.displayName = "Button"; // Needed for forwardRef components
