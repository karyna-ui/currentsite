"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Parallax } from "@/app/components/common/animations/parallax";
import Squares from "@/app/components/common/utils/squares";
import { Label } from "@/app/components/globals/label";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import "./style.scss";

import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokEditable } from '@storyblok/js';

export function Values() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  const { values } = blok ?? {};
  if (!blok) return null

  return (
    <section className="about-values" {...storyblokEditable(blok)}>
      {blok.image?.filename && (
        <Parallax>
          <div className="gl-image--helper">
            <div className="gl-image">
              <Image
                loader={storyblokLoader}
                src={blok.image.filename.replace("https://a", "https://a2")}
                alt="Hero image"
                width={1024}
                height={1024}
              />
            </div>
          </div>
        </Parallax>
      )}

      <div className="about-values__list layout-grid">
        <Squares top />
        <div className="about-values__list__blok">
          <p className="h2 title">
            <LetterReveal trigger>
              <span>{blok.title}</span>
            </LetterReveal>
          </p>
          <div className="layout-grid-inner">
            {values?.map((item: Blok, i: number) => (
              <ContentReveal trigger key={i}>
                <div className="value-item">
                  <Label contrast>{String(i + 1).padStart(2, "0")}</Label>
                  <p className="t-h3">{item.title}</p>
                  <p className="p-s">
                    <LetterReveal trigger>
                      <span>{item.text}</span>
                    </LetterReveal>
                  </p>
                </div>
              </ContentReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
