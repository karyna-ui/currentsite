"use client";
import { A } from "@/app/components/globals/a-div";
import { Button } from "@/app/components/globals/button";
import { Logo } from "@/app/components/globals/svg/logo";
import { Menu } from "@/app/components/globals/svg/menu";

import { useTracking } from "@/libs/analytics/useTracking";
import { useLenis } from "@/libs/lenis";
import { Blok, ButtonType } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
import clsx from "clsx";
import gsap from "gsap/all";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "../theme-toggle";
import "./style.scss";

// TEMPORARY until the CMS header nav lists Inference: insert it right after
// GPUs (marketplace), unless the CMS already has it.
const INFERENCE_LINK: Blok = {
  _uid: "nav-inference",
  component: "link-blok",
  text: "Inference",
  url: { url: "/inference", cached_url: "/inference", linktype: "url" },
};

const withInference = (items?: Blok[]): Blok[] => {
  const list = items ?? [];
  if (list.some((item) => JSON.stringify(item).toLowerCase().includes("inference"))) {
    return list;
  }
  const gpus = list.findIndex((item) => JSON.stringify(item.url ?? "").includes("marketplace"));
  return gpus === -1
    ? [...list, INFERENCE_LINK]
    : [...list.slice(0, gpus + 1), INFERENCE_LINK, ...list.slice(gpus + 1)];
};

// Blog is appended to the header menus code-side until the CMS nav lists it.
const BLOG_LINK: Blok = {
  _uid: "nav-blog",
  component: "link-blok",
  text: "Blog",
  url: { url: "/blog", cached_url: "/blog", linktype: "url" },
};

// TEMPORARY one-line descriptions for the product cards in the mobile menu,
// until they're fields on the CMS `large_links` items.
const PRODUCT_BLURBS: Record<string, string> = {
  gpus: "H100, H200, B200 on demand or reserved",
  inference: "Leading models through one API",
};

const productKey = (href: string) =>
  href.includes("inference") ? "inference" : href.includes("marketplace") ? "gpus" : "";

// The CMS calls the GPUs card "On-Demand"; use the header's own name for the
// same page ("GPUs") so the two menus agree.
const productLabel = (item: Blok, navPages?: Blok[]) => {
  const href = resolveLink(item.url);
  const match = withInference(navPages).find((page) => resolveLink(page.url) === href);
  return match?.text ?? item.text;
};

function ProductIcon({ href }: { href: string }) {
  return productKey(href) === "inference" ? (
    <svg className="header__nav__tile-icon" viewBox="0 0 22 22" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="M3 11h16M11 3c3 3 3 13 0 16M11 3c-3 3-3 13 0 16" />
    </svg>
  ) : (
    <svg className="header__nav__tile-icon" viewBox="0 0 22 22" aria-hidden>
      <rect x="2" y="5" width="18" height="12" rx="1.5" />
      <path d="M6 9h4v4H6zM13 9h4M13 12h4" />
    </svg>
  );
}

function NavArrow({ external }: { external?: boolean }) {
  return (
    <svg className="header__nav__arrow" viewBox="0 0 14 14" aria-hidden>
      <path d={external ? "M4 10 10 4M5 4h5v5" : "M3 7h8M7.5 3.5 11 7l-3.5 3.5"} />
    </svg>
  );
}

export function HeaderClient({ story }: { story: Blok }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const { trackEvent } = useTracking();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const linkButtons = useRef<unknown[]>([]);
  const tl = useRef<GSAPTimeline | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [scrollValue, setScrollValue] = useState(0);

  const handleHeaderButtonClick = (text: string, url: string) => {
    trackEvent("ctaClick", {
      cta_text: text,
      destination_url: url,
      cta_location: "header_button",
    });
  };

  const onMenuClick = () => {
    const next = !isMenuOpen;
    setIsMenuOpen(next);
    tl.current?.timeScale(next ? 1 : 2);
    tl.current?.[next ? "play" : "reverse"]();
    lenis?.[next ? "stop" : "start"]();
  };

  const onScroll = ({ scroll }: { scroll: number }) => {
    setScrollValue(scroll);
  };

  useLenis(onScroll);

  useEffect(() => {
    if (isMenuOpen) {
      onMenuClick();
    }
  }, [pathname]);

  // Escape closes the menu.
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onMenuClick();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  // Header buttons from the CMS, reused at the foot of the mobile menu: the
  // purple one (Get Started) leads, the plain link (Log In) sits under it and
  // the other button (Schedule a Call) becomes a small text link.
  const menuButtons = (() => {
    const items = (story?.button_links ?? []) as Blok[];
    const pick = (test: (type: string) => boolean) =>
      items.find((item) => test(String(item.type ?? "").toLowerCase()))?.link?.[0] as
        | Blok
        | undefined;
    return {
      primary: pick((type) => type === "purple"),
      login: pick((type) => type === "link"),
      secondary: pick((type) => type !== "purple" && type !== "link"),
    };
  })();

  useEffect(() => {
    if (!story) return;

    // The menu itself fades in with CSS; this only hides the header's own
    // links and buttons while it's open.
    tl.current = gsap.timeline({ paused: true });

    tl.current.to(linkButtons.current, {
      opacity: 0,
      duration: 0.5,
      stagger: 0.015,
    });

    return () => {
      tl.current?.revert();
      tl.current?.kill();
    };
  }, [story]);

  return (
    <header ref={overlayRef} className="header">
      <div className={clsx("overlay", { active: isMenuOpen })} />
      <div className="header__gradient" />
      <div className="header__wrapper">
        <div>
          <A href="/">
            <Logo />
          </A>
        </div>
        <div className="flex flex-1">
          <div className="actions opacity-100 flex-1">
            <div
              className={clsx("nav-links", {
                hide: scrollValue > 80,
              })}
            >
              {[...withInference(story.nav_pages), BLOG_LINK].map((item: Blok, i: number) => (
                <span key={i}>
                  <A
                    ref={(el) => {
                      linkButtons.current.push(el);
                    }}
                    href={resolveLink(item.url)}
                  >
                    <span className="caption">{item.text}</span>
                  </A>
                </span>
              ))}
            </div>
            <div className="flex flex-1 justify-end gap-2">
              {story.button_links?.map((item: Blok, i: number) => {
                if (item.type === "link") {
                  const link = item.link[0];
                  return (
                    <A
                      key={i}
                      ref={(el) => {
                        linkButtons.current.push(el);
                      }}
                      className={clsx(
                        "text items-center hidden lg:flex mr-1 cursor-pointer",
                        {
                          hide: scrollValue > 80,
                        }
                      )}
                      href={resolveLink(link.url)}
                    >
                      <span className="caption !cursor-pointer">
                        {link.text}
                      </span>
                    </A>
                  );
                }
                return (
                  <Button
                    key={i}
                    ref={(el) => {
                      linkButtons.current.push(el);
                    }}
                    label={item.link[0].text}
                    type={ButtonType[item.type as keyof typeof ButtonType]}
                    small
                    href={resolveLink(item.link[0].url)}
                    className="link-button"
                    buttonClassName="button-cta"
                    callback={() =>
                      handleHeaderButtonClick(
                        item.link[0].text,
                        resolveLink(item.link[0].url)
                      )
                    }
                  />
                );
              })}
            </div>
            <div className="lg:hidden">
              <Menu callback={onMenuClick} active={isMenuOpen} />
            </div>
          </div>
          {/* Mobile menu (option B, "Grouped"): products as two outlined
              cards, company pages as ruled links, then the header buttons. */}
          <nav
            className={clsx("header__nav", { active: isMenuOpen })}
            aria-hidden={!isMenuOpen}
          >
            <div className="header__nav__inner">
              <div className="header__nav__group">
                <p className="header__nav__eyebrow">Products</p>
                <div className="header__nav__tiles">
                  {(story.large_links ?? []).map((item: Blok, i: number) => {
                    const href = resolveLink(item.url);
                    return (
                      <A
                        key={i}
                        href={href}
                        className={clsx("header__nav__tile", {
                          current: isCurrent(href),
                        })}
                      >
                        <ProductIcon href={href} />
                        <span>
                          <span className="header__nav__tile-title">
                            {productLabel(item, story.nav_pages)}
                          </span>
                          {PRODUCT_BLURBS[productKey(href)] && (
                            <span className="header__nav__tile-text">
                              {PRODUCT_BLURBS[productKey(href)]}
                            </span>
                          )}
                        </span>
                      </A>
                    );
                  })}
                </div>
              </div>

              <div className="header__nav__group">
                <p className="header__nav__eyebrow">Company</p>
                <div className="header__nav__links">
                  {[...(story.menu_links ?? []), BLOG_LINK]
                    // The logo already links home.
                    .filter((item: Blok) => !/^\/(home[\w-]*)?$/.test(resolveLink(item.url)))
                    .map((item: Blok, i: number) => {
                      const href = resolveLink(item.url);
                      const external = /^https?:/.test(href);
                      return (
                        <A
                          key={i}
                          href={href}
                          className={clsx("header__nav__link", {
                            current: isCurrent(href),
                          })}
                        >
                          {item.text}
                          <NavArrow external={external} />
                        </A>
                      );
                    })}
                </div>
              </div>

              <div className="header__nav__foot">
                {menuButtons.primary && (
                  <Button
                    label={menuButtons.primary.text}
                    type={ButtonType.PURPLE}
                    href={resolveLink(menuButtons.primary.url)}
                    callback={() =>
                      handleHeaderButtonClick(
                        menuButtons.primary!.text,
                        resolveLink(menuButtons.primary!.url)
                      )
                    }
                  />
                )}
                {menuButtons.login && (
                  <Button
                    label={menuButtons.login.text}
                    type={ButtonType.SECONDARY}
                    href={resolveLink(menuButtons.login.url)}
                  />
                )}
                <div className="header__nav__meta">
                  {menuButtons.secondary ? (
                    <A
                      href={resolveLink(menuButtons.secondary.url)}
                      className="header__nav__meta-link"
                    >
                      {menuButtons.secondary.text} →
                    </A>
                  ) : (
                    <span />
                  )}
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
