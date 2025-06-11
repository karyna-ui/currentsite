/* eslint-disable @typescript-eslint/no-explicit-any */
import { StoryblokContextProvider } from '@/libs/storyblok/context'
import { AudioSection } from "@/app/components/common/audio";
import { EndPage } from "@/app/components/common/end-page";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { Faq } from "@/app/components/site/[common]/faq";
import { Features } from "@/app/components/site/[common]/features";
import SMBs from "@/app/components/site/[common]/smbs";
import { Testimonials } from "@/app/components/site/[common]/testimonials";
import { Values } from "@/app/components/site/[common]/values";
import { AboutHero } from "@/app/components/site/about/hero";
import Investors from "@/app/components/site/about/investors";
import Join from "@/app/components/site/about/join";
import { Team } from "@/app/components/site/about/team";
import { Vision } from "@/app/components/site/about/vision";
import { HomeCards } from "@/app/components/site/home/cards";
import { HomeHero } from "@/app/components/site/home/hero";
import { HomeList } from "@/app/components/site/home/list";
import { HomeServices } from "@/app/components/site/home/services";
import { HomeStats } from "@/app/components/site/home/stats";
import Availability from "@/app/components/site/inference/availability";
import { InferenceHero } from "@/app/components/site/inference/hero";
import PricingModels from "@/app/components/site/inference/pricing-models";
import { PricingTab } from "@/app/components/site/inference/pricing-tab";
import PricingTable from "@/app/components/site/inference/pricing-table";
import Comparison from "@/app/components/site/marketplace/comparison";
import { MarketplaceHero } from "@/app/components/site/marketplace/hero";
import TabList from "@/app/components/site/marketplace/tab-list";
import UseCases from "@/app/components/site/marketplace/use-cases";

// import dynamic from "next/dynamic";

// const AudioSection = dynamic(
//   () => import("@/app/components/common/audio").then((mod) => mod.AudioSection),
//   {
//     ssr: false,
//   }
// );

// const Faq = dynamic(
//   () => import("@/app/components/site/[common]/faq").then((mod) => mod.Faq),
//   {
//     ssr: false,
//   }
// );

import type { Blok } from "@/libs/types/const";
import type { FC } from "react";

type StoryblokComponentType = FC<any>;

const COMPONENT_MAP: Record<string, StoryblokComponentType> = {
  "home-hero-new": HomeHero,
  "home-features": Features,
  "home-cards": HomeCards,
  "home-list": HomeList,
  "home-services-new": HomeServices,
  "home-stats": HomeStats,
  "home-testimonials-new": Testimonials,
  "faq-section": Faq as StoryblokComponentType,
  "end-page": EndPage,
  "tab-list": TabList,
  "use-cases": UseCases,
  values: Values,
  "marketplace-comparison": Comparison,
  "pricing-models": PricingModels,
  availability: Availability,
  "pricing-table": PricingTable,
  smbs: SMBs,
  "about-team-new": Team,
  "about-investors": Investors,
  "about-vision": Vision,
  "about-audio": AudioSection as StoryblokComponentType,
  "about-careers": Join,
  "about-hero": AboutHero,
  "content-block": StoryblokRichText,
  "marketplace-hero": MarketplaceHero,
  "inference-hero": InferenceHero,
  "pricing-tabs": PricingTab,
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

        return (
          <StoryblokContextProvider blok={blok} options={{}}>
            <Component key={blok._uid} blok={blok}/>;
          </StoryblokContextProvider>
        )
      })}
    </>
  );
};

export default StoryBlokComponentMap;
