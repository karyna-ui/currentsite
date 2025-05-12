// import { Features } from "../components/site/[common]/features";

import Pricing from "../components/site/inference/pricing";
import PricingModels from "../components/site/inference/pricing-models";
export default function Inference() {
  return (
    <main className="page-inference">
      {/* <Features /> */}
      <Pricing />
      <PricingModels />
    </main>
  );
}
