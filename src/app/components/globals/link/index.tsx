"use client";
import { HTMLAttributes } from "react";
import { A } from "../a-div";
import "./style.scss";

type LinkProps = {
  href?: string;
  children?: React.ReactNode;
} & HTMLAttributes<HTMLElement>;

export function Link({ href, children, ...rest }: LinkProps) {
  return (
    <A href={href} {...rest}>
      <div className="link p-s">
        <div>
          <span>{children}</span>
          <span>{children}</span>
        </div>
      </div>
    </A>
  );
}
