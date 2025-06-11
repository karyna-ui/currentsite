"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import ButtonRender from "@/app/components/globals/button-render";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok, ButtonType } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import clsx from "clsx";
import { useState } from "react";
import { Button } from "../../../globals/button";
import { Label } from "../../../globals/label";
import "./style.scss";


export default function TabList() {
  const [active, setActive] = useState(0);
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  
  if (!blok) return null

  const tab = blok.tabs[active];

  return (
    <section className="marketplace-ds" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <div className="marketplace-ds__wrapper border-gray border-gray--strong">
          <div className="marketplace-ds__tab">
            {blok.tabs.map((item: Blok, i: number) => (
              <Button
                key={i}
                small
                label={item.tab}
                type={
                  active == i ? ButtonType.TINY_PURPLE : ButtonType.TINY_BLACK
                }
                callback={() => setActive(i)}
              />
            ))}
          </div>

          <TitleBlok eyebrow={tab.eyebrow} title={tab.title} text={tab.text} />

          <div className="marketplace-ds__content border-gray border-gray--strong">
            <div className="d-cards-wrapper border-gray border-gray--strong">
              {tab.stats?.map((item: Blok, index: number) => (
                <div className="card-ds bg-gray" key={index}>
                  <Label contrast>
                    {(index + 1).toString().padStart(2, "0")}
                  </Label>
                  <p className="p-m">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="d-list-wrapper">
              <div className="row title border-gray border-gray--strong">
                {tab.table.thead.map((item: Blok, i: number) => (
                  <Label key={i}>{item.value}</Label>
                ))}
              </div>

              {tab.table.tbody.map((item: Blok, index: number) => (
                <div
                  className="row item border-gray border-gray--strong"
                  key={index}
                >
                  <div>
                    {/* <VectorGraphic
                      className="svg-fill"
                      svg="/images/svgs/brands/nvidia.svg"
                    /> */}
                    <p className="p-s">{item.body[0].value}</p>
                  </div>
                  {item.body.slice(1).map((item: Blok, i: number) => (
                    <p
                      className={clsx("caption", item.value === "N/A" && "na")}
                      key={i}
                    >
                      {item.value}
                    </p>
                  ))}
                </div>
              ))}

              <div className="row actions border-gray border-gray--strong">
                <ButtonRender buttons={tab.button} tiny />
                <p className="p-s text-gray">{tab.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
