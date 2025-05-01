"use client";
import "./style.scss";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
  contrast?: boolean;
  fixed?: boolean;
}

export function Label({ children, className, contrast, fixed }: LabelProps) {
  return (
    <label
      className={`label ${className || ""} ${contrast ? "contrast" : ""} ${
        fixed ? "fixed" : ""
      }`}
    >
      {children}
    </label>
  );
}
