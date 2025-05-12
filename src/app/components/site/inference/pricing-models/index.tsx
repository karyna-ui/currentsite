"use client";
import { IconCard } from "@/app/components/common/icon-card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import Image from "next/image";
import "./style.scss";

export default function PricingModels() {
  return (
    <section className="inference-pricing-models layout-grid">
      <div className="inference-pricing-models__wrapper layout-grid-inner">
        <Squares top />
        <div className="content">
          <TitleBlok
            eyebrow="Pricing Models"
            title={{
              content: [{ type: "text", text: "Serverless Endpoints Pricing" }],
            }}
            text="Explore AI models tailored for diverse language tasks and applications. From specialized instruction-following models to versatile base models, find the best tool for your AI needs."
          />
          <ul className="content__list">
            {Array.from({ length: 4 }).map((_, index) => (
              <li className="content__list--item" key={index}>
                <IconCard
                  svg="/images/svgs/use-cases-icon.svg"
                  title="Machine learning training"
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="media">
          <div className="media__image">
            <Image
              src="/images/placeholders/team.webp"
              alt="Pricing models"
              width={100}
              height={100}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
