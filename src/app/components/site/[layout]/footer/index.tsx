"use client";
import { A } from "@/app/components/globals/a-div";
import { Label } from "@/app/components/globals/label";
import { Marquee } from "@/app/components/globals/marquee";
import { Logo } from "@/app/components/globals/svg/logo";
import useStoryblokStory from "@/hooks/useStoryblokStory";
import { Blok } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
import gsap from "gsap/all";
import { useEffect, useRef } from "react";
import "./style.scss";

export function Footer() {
  const { story } = useStoryblokStory({
    slug: "config-new",
  });

  const items = useRef<HTMLElement[]>([]);
  const { pages, resources, socials, legal } = story?.content ?? {};

  items.current = [];

  useEffect(() => {
    const elements = items.current.filter(Boolean);
    if (elements.length > 0) {
      console.log(elements);
      gsap.set(elements, { y: "100%" });
      gsap.to(elements, {
        y: 0,
        duration: 0.5,
        eass: "power1.inOut",
        stagger: 0.05,
        scrollTrigger: {
          trigger: elements[0],
          start: "top 90%",
          scrub: false,
        },
      });
    }
    return () => {};
  }, [story]);

  return (
    <footer className="footer">
      <div className="footer--logo">
        <Logo simple />
      </div>
      <div className="layout-grid">
        <div className="footer--item">
          <Label fixed>socials</Label>
          <ul className="footer--item__list">
            {socials?.map((social: Blok, i: number) => (
              <li key={i}>
                <A
                  ref={(el) => {
                    if (el) items.current.push(el);
                  }}
                  href={resolveLink(social.url)}
                >
                  <span>{social.text}</span>
                </A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer--item">
          <Label fixed>pages</Label>
          <ul className="footer--item__list">
            {pages?.map((item: Blok, i: number) => (
              <li key={i}>
                <A
                  ref={(el) => {
                    if (el) items.current.push(el);
                  }}
                  href={resolveLink(item.url)}
                >
                  <span>{item.text}</span>
                </A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer--item">
          <Label fixed>resources</Label>
          <ul className="footer--item__list">
            {resources?.map((resource: Blok, i: number) => (
              <li key={i}>
                <A
                  ref={(el) => {
                    if (el) items.current.push(el);
                  }}
                  href={resolveLink(resource.url)}
                >
                  <span>{resource.text}</span>
                </A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer--item">
          <Label fixed>newsletter</Label>
          {/* 
          <ul className="footer--item__list">
            {Data.resources.map((resource) => (
              <li key={resource.name}>
                <A href={resource.url}>
                  <span>{resource.name}</span>
                </A>
              </li>
            ))}
          </ul>
          */}
        </div>
      </div>
      <div className="layout-grid my-4">
        <div className="footer--links">
          {legal?.map((item: Blok, i: number) => (
            <A
              ref={(el) => {
                if (el) items.current.push(el);
              }}
              href={resolveLink(item.url)}
              key={i}
            >
              <label>{item.text}</label>
            </A>
          ))}
        </div>
        <div className="footer--links">
          <A href="/">
            <label>© Hyperbolic 2025</label>
          </A>
        </div>
        <div className="footer--links">
          <A href="/">
            <label>tagline hyperbolic</label>
          </A>
        </div>
      </div>
      <div>
        <div className="footer--copyright">
          <Marquee repeat={2}>
            <span>hyperbolic</span>
          </Marquee>
        </div>
      </div>
    </footer>
  );
}
