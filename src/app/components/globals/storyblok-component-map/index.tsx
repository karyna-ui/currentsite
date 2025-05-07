/* eslint-disable @typescript-eslint/no-explicit-any */

import { HomeHero } from "@/app/components/site/home/hero";
import { HomeFeatures } from "@/app/components/site/home/features";
import { HomeCards } from "@/app/components/site/home/cards";
import type { FC } from 'react';
import type { Blok } from "@/libs/types/const";

type StoryblokComponentType = FC<any>;

const COMPONENT_MAP: Record<string, StoryblokComponentType>  = {
  'home-hero-new': HomeHero,
  'home-features': HomeFeatures,
  'home-cards': HomeCards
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