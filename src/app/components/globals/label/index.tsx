"use client";
import { ScrambleText } from "../../common/animations/scramble-text";
import "./style.scss";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
  contrast?: boolean;
  available?: boolean;
  fixed?: boolean;
  readonly?: boolean;
}

export function Label({
  children,
  className,
  contrast,
  fixed,
  readonly,
  available,
}: LabelProps) {
  return (
    <ScrambleText trigger={!readonly} readonly={readonly}>
      <label
        className={`label ${className || ""} ${contrast ? "contrast" : ""} ${
          fixed ? "fixed" : ""
        } ${available ? "available" : ""}`}
      >
        {children}
      </label>
    </ScrambleText>
  );
}
