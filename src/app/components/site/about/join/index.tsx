"use client";

import { TitleBlok } from "@/app/components/common/title-blok";
import { Label } from "@/app/components/globals/label";
import "./style.scss";

export default function Join() {
  return (
    <section className="about-join layout-grid-large">
      <div className="about-join__media"></div>
      <div className="about-join__content layout-grid-inner">
        <div className="layout-block">
          <Label>Join Us</Label>
          <TitleBlok
            title="Hyperbolic isn’t just another AI company— we’re building the backbone of open access infrastructure."
            text="If you’re driven by impact, believe in open-source, and want to help build the most powerful AI cloud ever created, we want you on the team."
          />
        </div>
      </div>
    </section>
  );
}
