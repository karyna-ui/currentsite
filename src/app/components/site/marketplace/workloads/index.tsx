"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

export function MarketplaceWorkloads() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  return (
    <section className="marketplace-workloads" {...storyblokEditable(blok)}>
      <div className="layout-block">
        <Squares top />
        <div className="marketplace-workloads__head">
          <TitleBlok
            eyebrow={blok.eyebrow}
            title={blok.title}
            text={blok.intro}
          />
        </div>

        <ul className="marketplace-workloads__list">
          {blok.items?.map((item: Blok, i: number) => (
            <ContentReveal trigger key={i}>
              <li className="workload-item border-gray">
                <Label contrast>{String(i + 1).padStart(2, "0")}</Label>
                <p className="p-n">
                  <LetterReveal trigger>
                    <span>{typeof item === "string" ? item : item.text}</span>
                  </LetterReveal>
                </p>
              </li>
            </ContentReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
