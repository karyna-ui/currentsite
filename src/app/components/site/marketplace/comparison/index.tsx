"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import "./style.scss";

export default function Comparison() {
  return (
    <section className="marketplace-comparison">
      <div className="layout-grid">
        <Squares top />
        <div className="marketplace-comparison__wrapper layout-grid-inner">
          <TitleBlok
            centered
            eyebrow="Comparison"
            title={{
              content: [{ type: "text", text: "Way more Options" }],
            }}
            text="No vendor lock-in, instant availability, and up to 75% cost savings."
          />

          <div className="grid-container layout-grid-inner">
            <div className="marketplace-comparison__wrapper__list ">
              <ContentReveal trigger>
                <div className="item item__header layout-grid-inner border-gray">
                  <div>
                    <Label>Provider</Label>
                  </div>
                </div>
              </ContentReveal>
              <ContentReveal trigger>
                <div className="item item__header layout-grid-inner border-gray">
                  <div>
                    <p className="p-s">AWS</p>
                  </div>
                </div>
              </ContentReveal>
              <ContentReveal trigger>
                <div className="item item__header layout-grid-inner border-gray">
                  <div>
                    <p className="p-s">Fluidstack</p>
                  </div>
                </div>
              </ContentReveal>
            </div>

            <div className="list-container">
              <div className="marketplace-comparison__wrapper__grid ">
                <ContentReveal trigger>
                  <div className="item item__header layout-grid-inner border-gray">
                    <div>
                      <Label>H100 SXM</Label>
                    </div>
                    <div>
                      <Label>H200</Label>
                    </div>
                    <div>
                      <Label>RTX 4090</Label>
                    </div>
                    <div>
                      <Label>RTX 3080</Label>
                    </div>
                    <div>
                      <Label>RTX 3070</Label>
                    </div>
                  </div>
                </ContentReveal>
                {Array.from({ length: 2 }).map((_, index) => (
                  <ContentReveal trigger key={index}>
                    <div className="item layout-grid-inner border-gray">
                      <div>
                        <label>9.01X Cheaper</label>
                      </div>
                      <div>
                        <label>4.88X Cheaper</label>
                      </div>
                      <div>
                        <label className="na">not available</label>
                      </div>
                      <div>
                        <label className="na">not available</label>
                      </div>
                      <div>
                        <label className="na">not available</label>
                      </div>
                    </div>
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
