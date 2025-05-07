/* eslint-disable @typescript-eslint/no-explicit-any */

import { HomeHero } from "@/app/components/site/home/hero";
import { HomeFeatures } from "@/app/components/site/home/features";
import { HomeCards } from "@/app/components/site/home/cards";
import { HomeList } from "@/app/components/site/home/list"
import { HomeServices } from "@/app/components/site/home/services"
import { HomeStats } from "@/app/components/site/home/stats"
import { HomeTestimonials } from "@/app/components/site/home/testimonials";
import { HomeFaq } from "@/app/components/site/home/faq"
import { EndPage } from "@/app/components/common/end-page";

import type { FC } from 'react';
import type { Blok } from "@/libs/types/const";

type StoryblokComponentType = FC<any>;

const COMPONENT_MAP: Record<string, StoryblokComponentType>  = {
  'home-hero-new': HomeHero,
  'home-features': HomeFeatures,
  'home-cards': HomeCards,
  'home-list': HomeList,
  'home-services-new': HomeServices,
  'home-stats': HomeStats,
  'home-testimonials-new': HomeTestimonials,
  'home-faq': HomeFaq,
  'end-page': EndPage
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