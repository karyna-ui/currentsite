"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { IconCard } from "@/app/components/common/icon-card";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import Image from "next/image";
import "./style.scss";
import { Blok } from "@/libs/types/const";
import { useState } from "react";

type UseCasesProps = {
  blok: Blok
}

export default function UseCases({ blok }: UseCasesProps) {

  const { quotes } = blok ?? {}

  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <section className="marketplace-use-cases">
      <div className="layout-grid">
        <Squares top />
        <div className="marketplace-use-cases__title">
          <TitleBlok
            small
            eyebrow="Use Cases"
            title={{
              content: [
                {
                  type: "text",
                  text: "Built for Every Workload",
                },
              ],
            }}
          />
        </div>
        <div className="marketplace-use-cases__wrapper layout-grid-inner">
          <ul className="list">
            {quotes.map((item: Blok, index: number) => (
              <li key={index} onClick={() => setCurrentIndex(index)}>
                <IconCard
                  svg={item.icon[0].image.filename}
                  title={item.title}
                  link={false}
                />
              </li>
            ))}
          </ul>
          <div className="quote">
            <p className="display color-gray">“</p>
            <p className="p-l">
              <LetterReveal trigger>
                <span>
                  {quotes[currentIndex].quote}
                </span>
              </LetterReveal>
            </p>

            <div className="quote__author">
              <ContentReveal trigger>
                <div className="quote__author--image border-gray">
                  <Image
                    src={quotes[currentIndex].image[0].image.filename}
                    alt={quotes[currentIndex].name}
                    width={100}
                    height={100}
                  />
                </div>
              </ContentReveal>
              <div className="quote__author--name">
                <p className="p-m">
                  <LetterReveal trigger>
                    <span>{quotes[currentIndex].name}</span>
                  </LetterReveal>
                </p>
                <p className="p-s color-gray">
                  <LetterReveal trigger>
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
