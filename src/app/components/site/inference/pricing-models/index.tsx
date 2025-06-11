"use client";
import { IconCard } from "@/app/components/common/icon-card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import { useState } from "react";
import "./style.scss";

export default function PricingModels() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  const { models } = blok ?? {}

  const [currentIndex, setCurrentIndex] = useState(0)

  if (!blok) return null

  return (
    <section className="inference-pricing-models layout-grid" {...storyblokEditable(blok)}>
      <div className="inference-pricing-models__wrapper layout-grid-inner">
        <Squares top />
        <div className="content">
          <TitleBlok
            eyebrow={blok.eyebrow}
            title={blok.title}
            text={blok.text}
          />
          <ul className="content__list">
            {models?.map((item: Blok, index: number) => (
              <li className="content__list--item" key={index} onClick={() => setCurrentIndex(index)}>
                <IconCard
                  svg={item.icon[0].image.filename}
                  title={item.title}
                  link={false}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="media">
          <div className="media__image">
            <Image
              loader={storyblokLoader}
              src={models[currentIndex].image[0].image.filename}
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
