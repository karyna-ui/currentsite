/*

import { Vision } from "../components/site/about/vision";
import { HomeHero } from "../components/site/home/hero";
*/

import { Audio } from "../components/common/audio";

import { Team } from "../components/site/about/team";

export default function About() {
  return (
    <main>
      {/*
      <HomeHero />
      <Vision />
      <Audio
        src="/audio/placeholder.mp3"
        label="Founding Story"
        title="The Hyperbolic story begins with the stories of others."
        caption="A Berkeley professor struggling to find a sufficient machine for her research on the confidential computation of AI (aiming to ensure user privacy isn’t compromised by companies).<br/><br/>A startup trying to train an AI model for their own use case, giving up after realizing how much renting machines would reduce their runway.<br/><br/>A bright developer, who had built an app similar to Perplexity using the OpenAI API, only to be forced to drastically limit users due to the API rate limit and excessive costs.<br/><br/>From vantage points within startups and academia, Hyperbolic founders Jasper Zhang and Yuchen Jin saw talented people with promising ideas not coming to fruition. Their bottleneck to progress was not a lack of talent or enthusiasm, but compute. So they looked for it.
"
      />
      */}
      <Audio
        src="/audio/placeholder.mp3"
        label="Founding Story"
        title="The Hyperbolic story begins with the stories of others."
        caption="A Berkeley professor struggling to find a sufficient machine for her research on the confidential computation of AI (aiming to ensure user privacy isn’t compromised by companies).<br/><br/>A startup trying to train an AI model for their own use case, giving up after realizing how much renting machines would reduce their runway.<br/><br/>A bright developer, who had built an app similar to Perplexity using the OpenAI API, only to be forced to drastically limit users due to the API rate limit and excessive costs.<br/><br/>From vantage points within startups and academia, Hyperbolic founders Jasper Zhang and Yuchen Jin saw talented people with promising ideas not coming to fruition. Their bottleneck to progress was not a lack of talent or enthusiasm, but compute. So they looked for it.
"
      />
      <Team />
    </main>
  );
}
