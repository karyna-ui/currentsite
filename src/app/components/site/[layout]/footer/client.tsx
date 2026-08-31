"use client";
import { A } from "@/app/components/globals/a-div";
import { Label } from "@/app/components/globals/label";
import NewsletterSignup from "@/app/components/globals/newsletter-signup";
import { Logo } from "@/app/components/globals/svg/logo";
import { Blok } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "../theme-toggle";
import "./style.scss";

// Inference is hidden from all menus (per request) — filter out any footer
// link that references it, wherever the CMS lists it. Remove once the CMS
// nav no longer lists Inference.
const withoutInference = (items?: Blok[]): Blok[] =>
  (items ?? []).filter(
    (item) => !JSON.stringify(item).toLowerCase().includes("inference")
  );

// Trust Center is appended to the footer's legal links code-side until the CMS
// config lists it.
const TRUST_CENTER_LINK: Blok = {
  _uid: "footer-trust-center",
  component: "link-blok",
  text: "Trust Center",
  url: {
    url: "https://trust.hyperbolic.ai",
    cached_url: "https://trust.hyperbolic.ai",
    linktype: "url",
  },
};

export function FooterClient({ story }: { story: Blok }) {
  const [mounted, setMounted] = useState(false);
  const items = useRef<HTMLElement[]>([]);

  items.current = [];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="footer">
      <div className="footer--logo">
        <Logo simple />
      </div>
      <div className="layout-grid">
        <div className="footer--item">
          <Label readonly fixed>
            socials
          </Label>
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
          <Label readonly fixed>
            pages
          </Label>
          <ul className="footer--item__list">
            {withoutInference(story.pages).map((item: Blok, i: number) => (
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
          <Label readonly fixed>
            resources
          </Label>
          <ul className="footer--item__list">
            {withoutInference(story.resources).map((resource: Blok, i: number) => (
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
          <Label readonly fixed>
            newsletter
          </Label>
          <NewsletterSignup />
        </div>
      </div>
      <div className="layout-grid my-4">
        <div className="footer--links">
          {[...(story.legal ?? []), TRUST_CENTER_LINK].map((item: Blok, i: number) => (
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
          <button type="button" className="footer--cookie-settings" data-cookie-settings>
            <span className="caption">Cookie Settings</span>
          </button>
        </div>
        <div className="footer--links">
          <span className="caption">© Hyperbolic {new Date().getFullYear()}</span>
        </div>
        <div className="footer--links">
          <span className="caption">
            {mounted && (story.tagline || "The Open Access AI Cloud")}
          </span>
        </div>
        <ThemeToggle />
      </div>
      {/* <div>
        <div className="footer--copyright">
          <span>hyperbolic</span>
        </div>
      </div> */}
    </footer>
  );
}
