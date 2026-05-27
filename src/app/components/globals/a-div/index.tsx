"use client";
import { useLoader } from "@/hooks/useLoader";
import { useAppendUTMs } from "@/hooks/useUTMParams";
import clsx from "clsx";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { forwardRef, HTMLAttributes } from "react";

type LinkProps = {
  href?: string | boolean;
  noNewTab?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
} & HTMLAttributes<HTMLElement>;

const isAbsoluteLink = (href: string) => /^(?:[a-z]+:)?\/\//i.test(href);
const isMailOrTel = (href: string) => /^mailto:|^tel:/i.test(href);
const isAnchorLink = (href: string) => href.startsWith("#");

export const A = forwardRef<
  HTMLAnchorElement | HTMLDivElement | HTMLLinkElement,
  LinkProps
>(({ href, noNewTab = false, children, className, onClick, ...rest }, ref) => {
  const { startLoading } = useLoader();
  const router = useRouter();
  const pathname = usePathname();
  const appendUTMs = useAppendUTMs();

  if (typeof href === "string") {
    const isAbsolute = !noNewTab && (isMailOrTel(href) || isAbsoluteLink(href));
    const isAnchor = isAnchorLink(href);
    const isMailTo = isMailOrTel(href);

    const finalHref = isAbsolute && !isMailTo ? appendUTMs(href) : href;

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      // Call parent's onClick handler first if provided
      if (onClick) {
        onClick(e);
      }

      // Handle navigation with loading state for internal links
      if (href && pathname !== href && !isAbsolute && !isAnchor) {
        if (e.defaultPrevented) return; // Respect if parent called preventDefault
        e.preventDefault();
        startLoading();
        setTimeout(() => {
          router.push(href);
        }, 300);
      }
    };

    if (isAbsolute) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={clsx("a-div has-link cursor-pointer", className)}
          href={finalHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          {...rest}
        >
          {children}
        </a>
      );
    }

    if (isAnchor) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={clsx("a-div cursor-pointer", className)}
          href={href}
          onClick={handleClick}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={clsx("a-div has-link cursor-pointer", className)}
        href={href}
        onClick={handleClick}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      onClick={onClick}
      className={clsx("a-div", className)}
      {...rest}
    >
      {children}
    </div>
  );
});

A.displayName = "A";
