import { GPUS } from "./components/homepage/sections/gpus";
import { HomeHero } from "./components/site/home/hero";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <GPUS/>
    </main>
  );
}
