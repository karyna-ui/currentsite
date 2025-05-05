import { Audio } from "../components/common/audio";
import { Vision } from "../components/site/about/vision";
import { HomeHero } from "../components/site/home/hero";

export default function About() {
  return (
    <main>
      <HomeHero />
      <Vision />
      <Audio
        label="Founding Story"
        title="The Hyperbolic story begins with the stories of others."
        caption="A Berkeley professor struggling to find a sufficient machine for her research on the confidential computation of AI (aiming to ensure user privacy isn’t compromised by companies).<br/><br/>A startup trying to train an AI model for their own use case, giving up after realizing how much renting machines would reduce their runway."
      />
    </main>
  );
}
