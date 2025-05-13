"use client";

import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { A } from "@/app/components/globals/a-div";
import { Mic } from "@/app/components/globals/svg/mic";
import Image from "next/image";
import "./style.scss";

export function Faq() {
  return (
    <section className="home-faq">
      <div className="layout-grid-large">
        <div className="home-faq__media">
          <Image
            src="/images/placeholders/faq.webp"
            alt="FAQ"
            width={1920}
            height={810}
          />

          <div className="home-faq__media--title">
            <p className="h1">
              <LetterReveal trigger>
                <span>Have questions?</span>
              </LetterReveal>
            </p>
            <p className="p-n">
              <LetterReveal trigger>
                <span>Ask our AI agent and you will get answers.</span>
              </LetterReveal>
            </p>
          </div>

          <div className="home-faq__media--mic">
            <Mic />
          </div>

          <div className="home-faq__media--actions">
            <label>
              <LetterReveal trigger>
                <span>ask me about</span>
              </LetterReveal>
            </label>
            <div className="item__holder">
              <div className="item__holder--list">
                {Array.from({ length: 4 }).map((_, i) => (
                  <ContentReveal key={i} trigger>
                    <A href="/">
                      <span>Getting started {i}</span>
                    </A>
                  </ContentReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
