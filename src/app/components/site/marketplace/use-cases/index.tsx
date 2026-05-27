"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { IconCard } from "@/app/components/common/icon-card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import { useState } from "react";
import "./style.scss";

export default function UseCases() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const { quotes } = blok ?? {};

  const [currentIndex, setCurrentIndex] = useState(0);

  if (!blok) return null

  return (
    <section className="marketplace-use-cases" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <Squares top />
        <div className="marketplace-use-cases__title">
          <TitleBlok small eyebrow={blok.eyebrow} title={blok.title} />
        </div>
        <div className="marketplace-use-cases__wrapper layout-grid-inner">
          <ul className="list">
            {quotes.map((item: Blok, index: number) => (
              <li key={index} onClick={() => setCurrentIndex(index)}>
                <IconCard
                  className={currentIndex === index ? "active" : ""}
                  svg={item.icon[0].image.filename}
                  title={item.title}
                  link={false}
                />
              </li>
            ))}
          </ul>
          <div className="quote" key={currentIndex}>
            <p className="display color-gray">“</p>
            <p className="p-l">
              <LetterReveal>
                <span>{quotes[currentIndex].quote}</span>
              </LetterReveal>
            </p>

            <div className="quote__author">
              <ContentReveal>
                <div className="quote__author--image border-gray">
                  <Image
                    loader={storyblokLoader}
                    src={quotes[currentIndex].image[0].image.filename}
                    alt={quotes[currentIndex].name}
                    width={100}
                    height={100}
                  />
                </div>
              </ContentReveal>
              <div className="quote__author--name">
                <p className="p-m">
                  <LetterReveal>
                    <span>{quotes[currentIndex].name}</span>
                  </LetterReveal>
                </p>
                <p className="p-s color-gray">
                  <LetterReveal>
                    <span>{quotes[currentIndex].role}</span>
                  </LetterReveal>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
