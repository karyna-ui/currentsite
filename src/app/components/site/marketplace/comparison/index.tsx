"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import "./style.scss";

export default function Comparison() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  if (!blok) return null
  return (
    <section className="marketplace-comparison" {...storyblokEditable(blok)}>
      <div className="marketplace-comparison--background" />

      {blok.image?.filename && (
        <div className="gl-image">
          <Image
            loader={storyblokLoader}
            src={blok.image.filename.replace("https://a", "https://a2")}
            alt="Hero image"
            width={1024}
            height={1024}
          />
        </div>
      )}

      <div className="layout-grid">
        {/* <Squares top /> */}
        <div className="marketplace-comparison__wrapper layout-grid-inner">
          <TitleBlok
            centered
            eyebrow={blok.eyebrow}
            title={blok.title}
            text={blok.text}
          />

          <div className="grid-container layout-grid-inner">
            <div className="marketplace-comparison__wrapper__list ">
              <ContentReveal trigger>
                <div className="item item__header layout-grid-inner border-gray">
                  <div>
                    <Label>{blok.table.thead[0].value}</Label>
                  </div>
                </div>
              </ContentReveal>
              {blok.table.tbody.map((row: Blok, i: number) => (
                <ContentReveal trigger key={i}>
                  <div className="item item__header layout-grid-inner border-gray">
                    <div>
                      <p className="p-s">{row.body[0].value}</p>
                    </div>
                  </div>
                </ContentReveal>
              ))}
            </div>

            <div className="list-container">
              <div className="marketplace-comparison__wrapper__grid ">
                <ContentReveal trigger>
                  <div className="item item__header layout-grid-inner border-gray">
                    {blok.table.thead
                      .slice(1)
                      .map((item: Blok, index: number) => (
                        <div key={index}>
                          <Label>{item.value}</Label>
                        </div>
                      ))}
                  </div>
                </ContentReveal>
                {blok.table.tbody.map((row: Blok, row_i: number) => (
                  <ContentReveal trigger key={row_i}>
                    <div className="item layout-grid-inner border-gray">
                      {row.body.slice(1)?.map((item: Blok, index: number) => {
                        const className = !item.value.length
                          ? "na text-gray"
                          : "";
                        const content = !item.value.length
                          ? "Not Available"
                          : item.value;

                        return (
                          <div key={index}>
                            <label className={className}>{content}</label>
                          </div>
                        );
                      })}
                    </div>
                  </ContentReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
