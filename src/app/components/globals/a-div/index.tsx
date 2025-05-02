import Link from "next/link";
import { HTMLAttributes } from "react";

type LinkProps = {
  href?: string | boolean;
  noNewTab?: boolean;
  children?: React.ReactNode;
} & HTMLAttributes<HTMLElement>;

const isAbsoluteLink = (href: string) => /^(?:[a-z]+:)?\/\//i.test(href);
const isMailOrTel = (href: string) => /^mailto:|^tel:/i.test(href);
const isAnchorLink = (href: string) => href.startsWith("#");

export function A({ href, noNewTab = false, children, ...rest }: LinkProps) {
  if (typeof href === "string") {
    const isAbsolute = !noNewTab && (isMailOrTel(href) || isAbsoluteLink(href));
    const isAnchor = isAnchorLink(href);

    if (isAbsolute) {
      return (
        <a
          className="a-div has-link cursor-pointer"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          {...rest}
        >
          {children}
        </a>
      );
    }

    if (isAnchor) {
      return (
        <a className="a-div cursor-pointer" href={href} {...rest}>
          {children}
        </a>
      );
    }

    return (
      <Link className="a-div has-link cursor-pointer" href={href} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <div className="a-div" {...rest}>
      {children}
    </div>
  );
}
