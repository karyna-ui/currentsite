"use client";

import { ButtonType } from "@/libs/types/const";
import clsx from "clsx";
import { forwardRef, useRef } from "react";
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
