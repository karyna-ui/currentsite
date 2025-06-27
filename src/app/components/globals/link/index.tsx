"use client";
import { HTMLAttributes } from "react";
import { A } from "../a-div";
import "./style.scss";

type LinkProps = {
  href?: string;
  onClick: () => void;
  children?: React.ReactNode;
} & HTMLAttributes<HTMLElement>;

export function Link({ href, children, onClick, ...props }: LinkProps) {
  return (
    <A href={href} onClick={onClick} {...props}>
      <div className="link p-s">
        <div>
          <span>{children}</span>
          <span>{children}</span>
        </div>
      </div>
    </A>
  );
}
