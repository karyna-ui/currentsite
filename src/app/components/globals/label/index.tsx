"use client";
import { ScrambleText } from "../../common/animations/scramble-text";
import "./style.scss";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
  contrast?: boolean;
  fixed?: boolean;
  readonly?: boolean;
}

export function Label({
  children,
  className,
  contrast,
  fixed,
  readonly,
}: LabelProps) {
  return (
    <ScrambleText trigger={!readonly} readonly={readonly}>
      <label
        className={`label ${className || ""} ${contrast ? "contrast" : ""} ${
          fixed ? "fixed" : ""
        }`}
      >
        {children}
      </label>
    </ScrambleText>
  );
}
