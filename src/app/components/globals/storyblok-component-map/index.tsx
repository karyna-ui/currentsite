/* eslint-disable @typescript-eslint/no-explicit-any */

import { EndPage } from "@/app/components/common/end-page";
import { Faq } from "@/app/components/site/[common]/faq";
import { HomeCards } from "@/app/components/site/home/cards";
import { HomeHero } from "@/app/components/site/home/hero";
import { HomeList } from "@/app/components/site/home/list";
import { HomeServices } from "@/app/components/site/home/services";
import { HomeStats } from "@/app/components/site/home/stats";

import type { Blok } from "@/libs/types/const";
import type { FC } from "react";
import { Features } from "../../site/[common]/features";
import { Testimonials } from "../../site/[common]/testimonials";

type StoryblokComponentType = FC<any>;

const COMPONENT_MAP: Record<string, StoryblokComponentType> = {
  "home-hero-new": HomeHero,
  "home-features": Features,
  "home-cards": HomeCards,
  "home-list": HomeList,
  "home-services-new": HomeServices,
  "home-stats": HomeStats,
  "home-testimonials-new": Testimonials,
  "home-faq": Faq,
  "end-page": EndPage,
};

interface Props {
  bloks: Array<Blok>;
}

const StoryBlokComponentMap: React.FC<Props> = ({ bloks }) => {
  return (
    <>
      {bloks.map((blok) => {
        const Component = COMPONENT_MAP[blok.component];

        if (!Component) {
          console.warn(`No component found for: ${blok.component}`);
          return null;
        }

        return <Component key={blok._uid} blok={blok} />;
      })}
    </>
  );
};

export default StoryBlokComponentMap;
