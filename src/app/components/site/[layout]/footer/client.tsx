"use client";
import { A } from "@/app/components/globals/a-div";
import { Label } from "@/app/components/globals/label";
import NewsletterSignup from "@/app/components/globals/newsletter-signup";
import { Logo } from "@/app/components/globals/svg/logo";
import { Blok } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
import gsap from "gsap/all";
import { useEffect, useRef, useState } from "react";
import "./style.scss";
import ThemeToggle from "../theme-toggle";
import useBreakpoints from "@/hooks/useBreakpoints";

export function FooterClient({ story }: {story: Blok}) {
  const [mounted, setMounted] = useState(false)
  const items = useRef<HTMLElement[]>([]);
  const isDesktop = useBreakpoints()

  items.current = [];

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!story) return;

    const elements = items.current.filter(Boolean);
    if (elements.length > 0) {
      gsap.set(elements, { y: "100%" });
      gsap.to(elements, {
        y: 0,
        duration: 0.5,
        ease: "power1.inOut",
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
          <Label readonly fixed>socials</Label>
          <ul className="footer--item__list">
            {story.socials?.map((social: Blok, i: number) => (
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
          <Label readonly fixed>pages</Label>
          <ul className="footer--item__list">
            {story.pages?.map((item: Blok, i: number) => (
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
          <Label readonly fixed>resources</Label>
          <ul className="footer--item__list">
            {story.resources?.map((resource: Blok, i: number) => (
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
          <Label readonly fixed>newsletter</Label>
          <NewsletterSignup />
        </div>
      </div>
      <div className="layout-grid my-4">
        <div className="footer--links">
          {story.legal?.map((item: Blok, i: number) => (
            <A
              ref={(el) => {
                if (el) items.current.push(el);
              }}
              href={resolveLink(item.url)}
              key={i}
            >
              <span className="caption">{item.text}</span>
            </A>
          ))}
        </div>
        <div className="footer--links">
          <span className="caption">© Hyperbolic 2025</span>
        </div>
        <div className="footer--links">
          <span className="caption">{mounted && (isDesktop ? "Democratize AI innovation" : "Democratize AI")}</span>
        </div>
        <ThemeToggle/>
      </div>
      {/* <div>
        <div className="footer--copyright">
          <span>hyperbolic</span>
        </div>
      </div> */}
    </footer>
  );
}
