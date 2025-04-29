"use client";
import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { ButtonType } from "@/libs/types/const";
import "./style.scss";
import type { Blok } from "@/libs/types/const";

interface HomeHeroProps {
  blok: {
    buttons: Blok[]
    title_lines: Blok[]
    text: string
  }
}

export function HomeHero({ blok } : HomeHeroProps) {
  return (
    <section className="home-hero">
      <div className="layout-grid">
        <Squares bottom />
        <h1 className="display home-hero__title layout-grid-inner">
          {blok?.title_lines?.map((item, index) => {
            return <span key={index}>{item.text}</span>
          })}
        </h1>
        <div className="home-hero__content">
          <div>
            <p className="p-m">{blok?.text}</p>
            <div className="flex gap-4">
              {blok?.buttons?.map((item, index) => {
                return <Button key={index} href={item.link[0].url.url} label={item.link[0].text} type={ButtonType[item.type as keyof typeof ButtonType]}/>
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
