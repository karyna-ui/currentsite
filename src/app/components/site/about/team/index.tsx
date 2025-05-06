"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import Squares from "@/app/components/common/utils/squares";
import "./style.scss";

export function Team() {
  return (
    <section className="about-team">
      <div className="layout-grid">
        <Squares top />
        <div className="about-team__title">
          <p className="t-h3">
            <LetterReveal>
              <span>Team</span>
            </LetterReveal>
          </p>
          <p className="p-n">
            <LetterReveal>
              <span>
                We&apos;re researchers, builders and innovators building an
                inclusive AI ecosystem.
              </span>
            </LetterReveal>
          </p>
        </div>
      </div>
      <div className="about-team__members">
        <div className="member-item">
          <div className="member-item__image"></div>
          <div className="member-item__content">
            <p className="p-m">Dr. Jasper (Yue) Zhang</p>
            <p className="p-s">Co-Founder & CEO</p>
          </div>
        </div>
        <div className="member-item">2</div>
        <div className="member-item">3</div>
        <div className="member-item">4</div>
        <div className="member-item">5</div>
        <div className="member-item">6</div>
        <div className="member-item">7</div>
        <div className="member-item">8</div>
        <div className="member-item">9</div>
        <div className="member-item">10</div>
        <div className="member-item">11</div>
        <div className="member-item">12</div>
        <div className="member-item">13</div>
        <div className="member-item">14</div>
        <div className="member-item">15</div>
      </div>
    </section>
  );
}
