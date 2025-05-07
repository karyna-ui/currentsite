"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import "./style.scss";

export function Vision() {
  return (
    <section className="about-vision">
      <Squares top />
      <div className="about-vision__wrapper layout-grid">
        <div className="about-vision__wrapper--media"></div>
        <div className="about-vision__wrapper--bar"></div>
        <div className="about-vision__wrapper--content">
          <TitleBlok />
        </div>
      </div>
      <div className="about-vision__list layout-grid">
        <Squares top />
        <div className="about-vision__list__blok">
          <p className="t-h3 title">Values</p>
          <div className="layout-grid-inner">
            <ContentReveal trigger>
              <div className="vision-item">
                <Label contrast>01</Label>
                <p className="t-h3">Innovation</p>
                <p className="p-s">
                  <LetterReveal trigger>
                    <span>
                      Innovation drives everything at Hyperbolic. We build what
                      others haven’t, pushing the boundaries of AI
                      infrastructure and developer tools. From core tech to new
                      solutions, we’re here to answer one question: What can you
                      build with less?
                    </span>
                  </LetterReveal>
                </p>
              </div>
            </ContentReveal>
            <ContentReveal trigger>
              <div className="vision-item">
                <Label contrast>02</Label>
                <p className="t-h3">Automation</p>
                <p className="p-s">
                  <LetterReveal trigger>
                    <span>
                      We believe automation is critical to realizing AI’s full
                      potential. Our goal is to build the most automated
                      platform so developers can start building immediately.
                      Without sales calls, feature gating, or other unnecessary
                      friction.
                    </span>
                  </LetterReveal>
                </p>
              </div>
            </ContentReveal>
            <ContentReveal trigger>
              <div className="vision-item">
                <Label contrast>01</Label>
                <p className="t-h3">Innovation</p>
                <p className="p-s">
                  <LetterReveal trigger>
                    <span>
                      Innovation drives everything at Hyperbolic. We build what
                      others haven’t, pushing the boundaries of AI
                      infrastructure and developer tools. From core tech to new
                      solutions, we’re here to answer one question: What can you
                      build with less?
                    </span>
                  </LetterReveal>
                </p>
              </div>
            </ContentReveal>
            <ContentReveal trigger>
              <div className="vision-item">
                <Label contrast>02</Label>
                <p className="t-h3">Automation</p>
                <p className="p-s">
                  <LetterReveal trigger>
                    <span>
                      We believe automation is critical to realizing AI’s full
                      potential. Our goal is to build the most automated
                      platform so developers can start building immediately.
                      Without sales calls, feature gating, or other unnecessary
                      friction.
                    </span>
                  </LetterReveal>
                </p>
              </div>
            </ContentReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
