"use client";
import "./style.scss";

interface SquaresProps {
  top?: boolean;
  bottom?: boolean;
}

export default function Squares({ top, bottom }: SquaresProps) {
  return (
    <div className="squares">
      {top && <div className="squares--top layout-block" />}
      {bottom && <div className="squares--bottom layout-block" />}
    </div>
  );
}
