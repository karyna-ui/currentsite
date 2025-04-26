import { HomeCards } from "./components/site/home/cards";
import { HomeFeatures } from "./components/site/home/features";
import { HomeHero } from "./components/site/home/hero";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeFeatures />
      <HomeCards />
    </main>
  );
}

