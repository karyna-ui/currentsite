"use client";
import { A } from "../../globals/a-div";
import { VectorGraphic } from "../../globals/vector-graphic";
import { ContentReveal } from "../animations/content-reveal";
import "./style.scss";

interface IconCardProps {
  svg: string;
  title: string;
  link?: string | boolean;
}

export function IconCard({ svg, title, link = "#" }: IconCardProps) {
  return (
    <ContentReveal trigger>
      <div className="icon-card border-gray">
        <A href={link}>
          <div className="icon-card--icon border-gray">
            <VectorGraphic svg={svg} />
          </div>
          <p className="p-n">{title}</p>
        </A>
      </div>
    </ContentReveal>
  );
}
