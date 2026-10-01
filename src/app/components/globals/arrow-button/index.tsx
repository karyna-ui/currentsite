"use client";
import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";
import "./style.scss";

type ArrowButtonProps = {
  direction: "prev" | "next";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children">;

// Outlined carousel arrow: thin line arrow, same radius as the site's buttons.
export function ArrowButton({ direction, className, ...props }: ArrowButtonProps) {
  return (
    <button
      type="button"
      className={clsx("arrow-button", `arrow-button--${direction}`, className)}
      {...props}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path
          d="M13 8H3M3 8L7.5 3.5M3 8L7.5 12.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
