import { Label } from "@/app/components/globals/label";
import Squares from "@/app/components/common/utils/squares";
import {
  Bot,
  Building2,
  CalendarClock,
  Cpu,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./style.scss";

type UseCase = {
  Icon: LucideIcon;
  label: string;
  title: string;
  description: string;
};

const USE_CASES: UseCase[] = [
  {
    Icon: Cpu,
    label: "Training",
    title: "Foundation-model training",
    description:
      "Reserved multi-node H100, H200, and B200 clusters with high-performance interconnects for long, uninterrupted training runs.",
  },
  {
    Icon: SlidersHorizontal,
    label: "Fine-tuning",
    title: "Fine-tuning & LoRA",
    description:
      "Bare-metal single-node and small multi-node capacity for fast iteration on open-source checkpoints and custom models.",
  },
  {
    Icon: Layers,
    label: "Batch",
    title: "Batch compute jobs",
    description:
      "On-demand GPU capacity for experiments, evaluations, data processing, and other compute-heavy AI workloads.",
  },
  {
    Icon: CalendarClock,
    label: "Training",
    title: "Long-running training jobs",
    description:
      "Run extended training workloads on dedicated GPU capacity with predictable availability, stable performance, and fewer interruptions.",
  },
  {
    Icon: Bot,
    label: "Agents",
    title: "Agent automation",
    description:
      "Programmatically launch and manage GPU resources for agent workflows, evaluation pipelines, and other compute-heavy automation.",
  },
  {
    Icon: Building2,
    label: "Enterprise",
    title: "Private infrastructure",
    description:
      "Private Cloud environments with dedicated hardware, isolated networking, and deployment support for teams ready to scale long term.",
  },
];

export function UseCases() {
  return (
    <section className="useCases">
      <div className="useCases__background" />
      <Squares top bottom />
      <div className="layout-grid">
        <div className="useCases__inner">
          <div className="useCases__header">
            <Label>Use Cases</Label>
            <h2 className="useCases__title t-h2">
              What teams build on Hyperbolic.
            </h2>
            <p className="useCases__intro p-n">
              From frontier training to long-running production workloads,
              Hyperbolic gives AI teams flexible access to high-performance GPU
              compute through On-Demand GPUs, Reserved Clusters, and Private
              Cloud.
            </p>
          </div>

          <div className="useCases__grid">
            {USE_CASES.map(({ Icon, title, description }) => (
              <div className="useCases__item" key={title}>
                <div className="useCases__icon">
                  <Icon size={22} strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="useCases__itemTitle p-m">{title}</h3>
                <p className="useCases__itemDesc p-s">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
