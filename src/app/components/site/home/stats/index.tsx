"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { ButtonType } from "@/libs/types/const";
import "./style.scss";

export function HomeStats() {
  return (
    <section className="home-stats">
      <div className="layout-grid-large">
        <Squares bottom />
        <div className="home-stats__media">
          <div className="home-stats__media__content">
            <p className="h1">Hyperbolic Works, No Hyperbole</p>
            <Button label="Label" type={ButtonType.PURPLE} />
          </div>
        </div>
        <div className="home-stats__list">
          {[...Array(4)].map((_, i) => (
            <ContentReveal trigger key={i}>
              <div className="home-stats__list--item layout-grid-inner">
                <div className="home-stats__list--item--content">
                  <p className="t-h3">165K+ developers</p>
                  <p className="p-n">leveraging Hyperbolic’s AI ecosystem</p>
                </div>
                <div className="home-stats__list--item--image">
                  <div />
                </div>
              </div>
            </ContentReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
