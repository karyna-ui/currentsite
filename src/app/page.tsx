import { HomeCards } from "./components/site/home/cards";
import { HomeFeatures } from "./components/site/home/features";
import { HomeHero } from "./components/site/home/hero";
import { HomeList } from "./components/site/home/list";
export default function Home() {
  return (
    <main>
      <HomeHero />
      <HomeFeatures />
      <HomeCards />
      <HomeList />
    </main>
  );
}
