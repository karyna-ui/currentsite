"use client";

import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";
import "./style.scss";
interface BtnIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  flip?: boolean;
  children?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  small?: boolean;
}

export function BtnIcon({
  children,
  flip,
  disabled,
  className,
  small,
  onClick,
  ...props
}: BtnIconProps) {
  return (
    <button
      className={clsx("btn-icon", className, {
        flip,
        disabled,
        small,
      })}
      type="button"
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
