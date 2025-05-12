// import { Features } from "../components/site/[common]/features";

import SMBs from "../components/site/[common]/smbs";
import Availability from "../components/site/inference/availability";
import Pricing from "../components/site/inference/pricing";
import PricingModels from "../components/site/inference/pricing-models";

export default function Inference() {
  return (
    <main className="page-inference">
      {/* <Features /> */}
      <Availability />
      <Pricing />
      <PricingModels />
      <SMBs />
    </main>
  );
}
