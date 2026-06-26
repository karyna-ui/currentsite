import { A } from "@/app/components/globals/a-div";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import "./style.scss";

type Tier = {
  icon: string;
  title: string;
  href: string;
  description: string;
};

const TIERS: Tier[] = [
  {
    icon: "https://a-us.storyblok.com/f/1019538/24x24/c571d61b03/gpu-marketplace.svg",
    title: "On-Demand GPUs",
    href: "https://app.hyperbolic.xyz",
    description:
      "Launch H100, H200, B200, and other high-performance GPUs in minutes with no commitment. Best for flexible, usage-based access when you need capacity now.",
  },
  {
    icon: "https://a-us.storyblok.com/f/1019538/24x24/81c461d596/serverless.svg",
    title: "Reserved Clusters",
    href: "https://calendly.com/d/cq79-jyv-jg4/hyperbolic-sales-demo?month=2025-06",
    description:
      "Reserve dedicated capacity at discounted rates with commitments under one year. Best for steady production workloads that need predictable GPU access.",
  },
  {
    icon: "https://a-us.storyblok.com/f/1019538/24x24/55c334d998/bulk.svg",
    title: "Private Cloud",
    href: "https://calendly.com/d/cq79-jyv-jg4/hyperbolic-sales-demo?month=2025-06",
    description:
      "Get access to Hyperbolic's supplier network for dedicated, long-term infrastructure at the lowest cost. Best for teams that need predictable capacity and are ready for the longest-term commitment.",
  },
];

export function HomeTierCards() {
  return (
    <div className="tierCards layout-grid">
      <div className="tierCards__grid">
        {TIERS.map((tier) => (
          <A key={tier.title} href={tier.href} className="tierItem">
            <div className="tierItem__icon">
              <VectorGraphic svg={tier.icon} />
            </div>
            <div className="tierItem__text">
              <span className="tierItem__title">
                {tier.title}
                <svg
                  className="tierItem__arrow"
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M5 11L11 5M11 5H6M11 5V10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="tierItem__desc">{tier.description}</p>
            </div>
          </A>
        ))}
      </div>
    </div>
  );
}
