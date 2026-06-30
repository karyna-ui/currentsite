"use client";

import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from "@/libs/storyblok/context";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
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

// Maps the Storyblok `icon` option value -> lucide icon component.
const ICONS: Record<string, LucideIcon> = {
  Cpu,
  SlidersHorizontal,
  Layers,
  CalendarClock,
  Bot,
  Building2,
};

export function UseCases() {
  const context = useStoryblokContext();
  const blok = context?.blok as Blok | undefined;

  if (!blok) return null;

  const items = (blok.items ?? []) as Blok[];

  return (
    <section className="useCases" {...storyblokEditable(blok)}>
      <div className="useCases__background" />
      <Squares top bottom />
      <div className="layout-grid">
        <div className="useCases__inner">
          <div className="useCases__header">
            {blok.eyebrow && <Label>{blok.eyebrow}</Label>}
            <h2 className="useCases__title t-h2">{blok.title}</h2>
            {blok.intro && <p className="useCases__intro p-n">{blok.intro}</p>}
          </div>

          <div className="useCases__grid">
            {items.map((item) => {
              const Icon = ICONS[item.icon as string] ?? Cpu;
              return (
                <div className="useCases__item" key={item._uid}>
                  <div className="useCases__icon">
                    <Icon size={22} strokeWidth={1.75} aria-hidden />
                  </div>
                  <h3 className="useCases__itemTitle p-m">{item.title}</h3>
                  <p className="useCases__itemDesc p-s">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
