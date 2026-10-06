"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

// Heading on the left, the workloads as numbered ruled rows on the right.
export function MarketplaceWorkloads() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  return (
    <section className="marketplace-workloads" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <div className="marketplace-workloads__head">
          <TitleBlok eyebrow={blok.eyebrow} title={blok.title} text={blok.intro} />
        </div>

        <div className="marketplace-workloads__body">
          <ContentReveal trigger>
            <ol className="marketplace-workloads__list">
              {blok.items?.map((item: Blok, i: number) => (
                <li className="workload-item" key={i}>
                  <span className="workload-item__num" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="workload-item__text">
                    <LetterReveal trigger>
                      <span>{typeof item === "string" ? item : item.text}</span>
                    </LetterReveal>
                  </p>
                </li>
              ))}
            </ol>
          </ContentReveal>
        </div>
      </div>
    </section>
  );
}
