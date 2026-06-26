import { Button } from "@/app/components/globals/button";
import { Label } from "@/app/components/globals/label";
import { ButtonType } from "@/libs/types/const";
import "./style.scss";

const SIGN_UP_URL = "https://app.hyperbolic.xyz";

type Audience = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  cta: { label: string; href: string };
};

const EYEBROW = "Who it's for";

const AUDIENCES: Audience[] = [
  {
    number: "01",
    title: "AI Natives",
    subtitle: "Scale AI workloads without waiting on traditional cloud capacity.",
    description:
      "Hyperbolic gives startups and AI-native teams fast access to high-performance GPU capacity for training, fine-tuning, inference, and production workloads. Start on demand, scale into reserved clusters, or move to dedicated Private Cloud infrastructure when your workload needs predictable capacity.",
    cta: { label: "Launch GPU Instance", href: SIGN_UP_URL },
  },
  {
    number: "02",
    title: "Researchers",
    subtitle: "Get the compute you need to move from idea to experiment faster.",
    description:
      "Hyperbolic helps researchers access H100, H200, B200, and other high-performance GPUs without long waitlists, rigid contracts, or complex procurement cycles. Spin up capacity when experiments are ready, scale as workloads grow, and keep your team focused on research instead of infrastructure.",
    cta: { label: "Start an Experiment", href: SIGN_UP_URL },
  },
  {
    number: "03",
    title: "Compute Providers",
    subtitle:
      "Turn available GPU capacity into revenue through Hyperbolic's global AI cloud network.",
    description:
      "Hyperbolic helps data centers and infrastructure providers connect their GPU supply to real AI demand. Through Forge and Hyperbolic's managed compute platform, providers can support on-demand, reserved, and private cloud deployments while reaching customers building at the frontier of AI.",
    cta: { label: "List Your GPU Capacity", href: "mailto:support@hyperbolic.ai" },
  },
];

export function WhoItsFor() {
  return (
    <section className="whoItsFor">
      <div className="layout-grid">
        <div className="whoItsFor__inner">
          <div className="whoItsFor__header">
            <Label>{EYEBROW}</Label>
            <h2 className="whoItsFor__title t-h2">
              We provide{" "}
              <span className="whoItsFor__accent">affordable GPU access</span>{" "}
              for those at the edges of AI
            </h2>
          </div>

          <ul className="whoItsFor__list">
            {AUDIENCES.map((a) => (
              <li className="whoItsFor__row" key={a.number}>
                <span className="whoItsFor__number mono">{a.number}</span>
                <div className="whoItsFor__rowTitle">
                  <h3 className="p-m">{a.title}</h3>
                </div>
                <div className="whoItsFor__rowBody">
                  <p className="whoItsFor__rowSubtitle p-n">{a.subtitle}</p>
                  <p className="whoItsFor__rowDesc p-s">{a.description}</p>
                </div>
                <div className="whoItsFor__cta">
                  <Button
                    label={a.cta.label}
                    href={a.cta.href}
                    type={ButtonType.SECONDARY}
                    small
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
