"use client";

import { A } from "@/app/components/globals/a-div";
import { Button } from "@/app/components/globals/button";
import { Logo } from "@/app/components/globals/svg/logo";
import { Menu } from "@/app/components/globals/svg/menu";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { ThemeContext } from "@/hooks/ThemeProvider";
import useStoryblokStory from "@/hooks/useStoryblokStory";
import { useLenis } from "@/libs/lenis";
import { Blok, ButtonType } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
import clsx from "clsx";
import gsap from "gsap/all";
import { usePathname } from "next/navigation";
import { useContext, useEffect, useRef, useState } from "react";
import "./style.scss";

export function Header() {
  const { story } = useStoryblokStory({
    slug: "config-new",
  });

  const pathname = usePathname();
  const lenis = useLenis();

  const { toggleTheme } = useContext(ThemeContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { nav_pages, button_links, large_links } = story?.content ?? {};
  const navButtons = useRef<unknown[]>([]);
  const extraButtons = useRef<unknown[]>([]);
  const linkButtons = useRef<unknown[]>([]);
  const tl = useRef<GSAPTimeline | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [scrollValue, setScrollValue] = useState(0);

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

    gsap.set(navButtons.current, { opacity: 0 });
    gsap.set(extraButtons.current, { opacity: 0 });

    tl.current = gsap.timeline({ paused: true });

    tl.current.to(linkButtons.current, {
      opacity: 0,
      duration: 0.5,
      stagger: 0.015,
    });

    tl.current.to(
      extraButtons.current,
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
        <div>
          <div className="actions opacity-100">
            <div
              className={clsx("nav-links", {
                hide: scrollValue > 80,
              })}
            >
              {nav_pages?.map((item: Blok, i: number) => (
                <A
                  key={i}
                  ref={(el) => {
                    linkButtons.current.push(el);
                  }}
                  href={resolveLink(item.url)}
                >
                  <span className="caption">{item.text}</span>
                </A>
              ))}
            </div>
            {button_links?.map((item: Blok, i: number) => (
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
              />
            ))}
            <Menu callback={onMenuClick} active={isMenuOpen} />
          </div>
          <nav className={clsx("header__nav", { active: isMenuOpen })}>
            <div className="header__nav__overlay" onClick={onMenuClick} />
            <div className="menu">
              <Button
                ref={(el) => {
                  navButtons.current[0] = el;
                }}
                label="Homepage"
                type={ButtonType.GRAY}
                small
                href="/"
              />
              {nav_pages?.map((item: Blok, i: number) => (
                <Button
                  key={i}
                  ref={(el) => {
                    navButtons.current[i + 1] = el;
                  }}
                  label={item.text}
                  type={ButtonType.GRAY}
                  small
                  href={resolveLink(item.url)}
                />
              ))}
            </div>
            <div className="extra">
              {large_links?.map((item: Blok, i: number) => {
                return (
                  <Button
                    key={i}
                    ref={(el) => {
                      extraButtons.current[i] = el;
                    }}
                    label={item.text}
                    type={ButtonType.GRAY}
                    icon="/images/svgs/gpu.svg"
                    href={resolveLink(item.url)}
                    small
                  />
                );
              })}
              <div
                ref={(el) => {
                  extraButtons.current[2] = el;
                }}
                className="theme-toggle border-gray cursor-pointer"
                onClick={toggleTheme}
              >
                <VectorGraphic svg="/images/svgs/light-icon.svg" />
                <VectorGraphic svg="/images/svgs/dark-icon.svg" />
                <div className="toggle-handle" />
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
