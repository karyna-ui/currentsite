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

export function HeaderClient({ story }: { story: Blok }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const { trackEvent } = useTracking();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navButtons = useRef<unknown[]>([]);
  const extraButtons = useRef<unknown[]>([]);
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

  useEffect(() => {
    if (!story) return;

    tl.current = gsap.timeline({ paused: true });

    tl.current.to(linkButtons.current, {
      opacity: 0,
      duration: 0.5,
      stagger: 0.015,
    });

    tl.current.to(
      [extraButtons.current, "#nav-theme-toggle"],
      {
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
      },
      0
    );
    tl.current.to(
      navButtons.current,
      { opacity: 1, duration: 0.5, stagger: 0.1 },
      0
    );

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
          <nav className={clsx("header__nav", { active: isMenuOpen })}>
            <div className="header__nav__overlay" onClick={onMenuClick} />
            <div className="menu">
              {[...(story.menu_links ?? []), BLOG_LINK].map((item: Blok, i: number) => (
                <Button
                  key={i}
                  ref={(el) => {
                    navButtons.current[i + 1] = el;
                  }}
                  label={item.text}
                  type={
                    (
                      pathname === "/"
                        ? pathname === resolveLink(item.url)
                        : resolveLink(item.url).includes(pathname)
                    )
                      ? ButtonType.PURPLE
                      : ButtonType.GRAY
                  }
                  small
                  href={resolveLink(item.url)}
                />
              ))}
            </div>
            <div className="extra">
              {(story.large_links ?? []).map((item: Blok, i: number) => {
                return (
                  <Button
                    key={i}
                    ref={(el) => {
                      extraButtons.current[i] = el;
                    }}
                    label={item.text}
                    type={
                      pathname === resolveLink(item.url)
                        ? ButtonType.PURPLE
                        : ButtonType.GRAY
                    }
                    icon="/images/svgs/gpu.svg"
                    href={resolveLink(item.url)}
                    big
                  />
                );
              })}
              <div id="nav-theme-toggle">
                <ThemeToggle />
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
