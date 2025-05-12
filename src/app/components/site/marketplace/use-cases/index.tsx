"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { A } from "@/app/components/globals/a-div";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import Image from "next/image";
import "./style.scss";

export default function UseCases() {
  return (
    <section className="marketplace-use-cases">
      <div className="layout-grid">
        <Squares top />
        <div className="marketplace-use-cases__title">
          <TitleBlok
            small
            eyebrow="Use Cases"
            title={{
              content: [
                {
                  type: "text",
                  text: "Built for Every Workload",
                },
              ],
            }}
          />
        </div>
        <div className="marketplace-use-cases__wrapper layout-grid-inner">
          <ul className="list">
            {Array.from({ length: 4 }).map((_, index) => (
              <ContentReveal trigger key={index}>
                <li className="list__item border-gray">
                  <A href="#">
                    <div className="list__item--icon border-gray">
                      <VectorGraphic svg="/images/svgs/use-cases-icon.svg" />
                    </div>
                    <p className="p-n">Machine learning training</p>
                  </A>
                </li>
              </ContentReveal>
            ))}
          </ul>
          <div className="quote">
            <p className="display color-gray">“</p>
            <p className="p-l">
              <LetterReveal trigger>
                <span>
                  Short quote from user about how ML researchers benefit from
                  marketplace
                </span>
              </LetterReveal>
            </p>

            <div className="quote__author">
              <ContentReveal trigger>
                <div className="quote__author--image border-gray">
                  <Image
                    src="/images/placeholders/team.webp"
                    alt="Reynold Xin"
                    width={100}
                    height={100}
                  />
                </div>
              </ContentReveal>
              <div className="quote__author--name">
                <p className="p-m">
                  <LetterReveal trigger>
                    <span>Reynold Xin</span>
                  </LetterReveal>
                </p>
                <p className="p-s color-gray">
                  <LetterReveal trigger>
                    <span>CTO, Databricks</span>
                  </LetterReveal>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
