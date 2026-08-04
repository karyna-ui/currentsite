/* eslint-disable @typescript-eslint/no-explicit-any */
import { AboutHero } from "@/app/components/site/about/hero";
import { HomeHero } from "@/app/components/site/home/hero";
import { InferenceHero } from "@/app/components/site/inference/hero";
import { MarketplaceHero } from "@/app/components/site/marketplace/hero";
import { StoryblokContextProvider } from "@/libs/storyblok/context";
import dynamic from "next/dynamic";

const StoryblokRichText = dynamic(
  () => import("@/app/components/globals/storyblok-richtext")
);
const SMBs = dynamic(() => import("@/app/components/site/[common]/smbs"));
const Investors = dynamic(
  () => import("@/app/components/site/about/investors")
);
const Join = dynamic(() => import("@/app/components/site/about/join"));
const Availability = dynamic(
  () => import("@/app/components/site/inference/availability")
);
const PricingModels = dynamic(
  () => import("@/app/components/site/inference/pricing-models")
);
const PricingTable = dynamic(
  () => import("@/app/components/site/inference/pricing-table")
);
const Comparison = dynamic(
  () => import("@/app/components/site/marketplace/comparison")
);
const MarketplaceCapacity = dynamic(() =>
  import("@/app/components/site/marketplace/capacity").then(
    (mod) => mod.MarketplaceCapacity
  )
);
const MarketplaceWorkloads = dynamic(() =>
  import("@/app/components/site/marketplace/workloads").then(
    (mod) => mod.MarketplaceWorkloads
  )
);
const TabList = dynamic(
  () => import("@/app/components/site/marketplace/tab-list")
);
const UseCases = dynamic(
  () => import("@/app/components/site/marketplace/use-cases")
);
const AudioSection = dynamic(() =>
  import("@/app/components/common/audio").then((mod) => mod.AudioSection)
);
const EndPage = dynamic(() =>
  import("@/app/components/common/end-page").then((mod) => mod.EndPage)
);
// const Faq = dynamic(() => import("@/app/components/site/[common]/faq").then(mod => mod.Faq))
const Features = dynamic(() =>
  import("@/app/components/site/[common]/features").then((mod) => mod.Features)
);
const Testimonials = dynamic(() =>
  import("@/app/components/site/[common]/testimonials").then(
    (mod) => mod.Testimonials
  )
);
const Values = dynamic(() =>
  import("@/app/components/site/[common]/values").then((mod) => mod.Values)
);
// const Team = dynamic(() =>
//   import("@/app/components/site/about/team").then((mod) => mod.Team)
// );
const Vision = dynamic(() =>
  import("@/app/components/site/about/vision").then((mod) => mod.Vision)
);
const HomeCards = dynamic(() =>
  import("@/app/components/site/home/cards").then((mod) => mod.HomeCards)
);
const HomeList = dynamic(() =>
  import("@/app/components/site/home/list").then((mod) => mod.HomeList)
);
const HomeServices = dynamic(() =>
  import("@/app/components/site/home/services").then((mod) => mod.HomeServices)
);
const HomeStats = dynamic(() =>
  import("@/app/components/site/home/stats").then((mod) => mod.HomeStats)
);
const PricingTab = dynamic(() =>
  import("@/app/components/site/inference/pricing-tab").then(
    (mod) => mod.PricingTab
  )
);
const FaqTraditional = dynamic(() =>
  import("@/app/components/site/[common]/faq-traditional").then(
    (mod) => mod.FaqTraditional
  )
);
const WhoItsFor = dynamic(() =>
  import("@/app/components/site/home/who-its-for").then((mod) => mod.WhoItsFor)
);
const HomeUseCases = dynamic(() =>
  import("@/app/components/site/home/use-cases").then((mod) => mod.UseCases)
);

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
  "home-features": Features as StoryblokComponentType,
  "home-cards": HomeCards as StoryblokComponentType,
  "home-list": HomeList as StoryblokComponentType,
  "home-services-new": HomeServices as StoryblokComponentType,
  "home-stats": HomeStats as StoryblokComponentType,
  "home-testimonials-new": Testimonials as StoryblokComponentType,
  // "faq-section": Faq as StoryblokComponentType,
  "end-page": EndPage as StoryblokComponentType,
  "tab-list": TabList as StoryblokComponentType,
  "use-cases": UseCases as StoryblokComponentType,
  values: Values as StoryblokComponentType,
  "marketplace-capacity": MarketplaceCapacity as StoryblokComponentType,
  "marketplace-comparison": Comparison as StoryblokComponentType,
  "marketplace-workloads": MarketplaceWorkloads as StoryblokComponentType,
  "pricing-models": PricingModels as StoryblokComponentType,
  availability: Availability as StoryblokComponentType,
  "pricing-table": PricingTable as StoryblokComponentType,
  smbs: SMBs as StoryblokComponentType,
  // "about-team-new": Team as StoryblokComponentType,
  "about-investors": Investors as StoryblokComponentType,
  "about-vision": Vision as StoryblokComponentType,
  "about-audio": AudioSection as StoryblokComponentType,
  "about-careers": Join as StoryblokComponentType,
  "about-hero": AboutHero,
  "content-block": StoryblokRichText as StoryblokComponentType,
  "marketplace-hero": MarketplaceHero,
  "inference-hero": InferenceHero,
  "pricing-tabs": PricingTab as StoryblokComponentType,
  "faq-traditional": FaqTraditional as StoryblokComponentType,
  "home-who-its-for": WhoItsFor as StoryblokComponentType,
  "home-use-cases": HomeUseCases as StoryblokComponentType,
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
          <StoryblokContextProvider blok={blok} options={{}} key={blok._uid}>
            <Component />
          </StoryblokContextProvider>
        );
      })}
    </>
  );
};

export default StoryBlokComponentMap;
