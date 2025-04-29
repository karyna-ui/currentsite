"use client";
import "./style.scss";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
  contrast?: boolean;
}

export function Label({ children, className, contrast }: LabelProps) {
  return (
    <label className={`label ${className || ""} ${contrast ? "contrast" : ""}`}>
      {children}
    </label>
  );
}
