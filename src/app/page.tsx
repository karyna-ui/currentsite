import { EndPage } from "./components/common/end-page";
import { HomeCards } from "./components/site/home/cards";
import { HomeFaq } from "./components/site/home/faq";
import { HomeFeatures } from "./components/site/home/features";
import { HomeHero } from "./components/site/home/hero";
import { HomeList } from "./components/site/home/list";
import { HomeServices } from "./components/site/home/services";
import { HomeStats } from "./components/site/home/stats";
import { HomeTestimonials } from "./components/site/home/testimonials";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeFeatures />
      <HomeCards />
      <HomeList />
      <HomeServices />
      <HomeStats />
      <HomeTestimonials />
      <HomeFaq />
      <EndPage />
    </main>
  );
}
