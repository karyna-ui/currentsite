"use client";
import { IconLink } from "@/app/components/common/icon-link";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Button } from "@/app/components/globals/button";
import { Label } from "@/app/components/globals/label";
import { Blok, ButtonType } from "@/libs/types/const";
import { useState } from "react";
import "./style.scss";
import ButtonRender from "@/app/components/globals/button-render";
import { useEffect } from "react";

type Tab = {
  type: "calculator" | "pricing";
  blok: Blok;
};

type Props = {
  blok: Blok
}

 /* Formula: Base Rate * (width/1024) * (height/1024) * (steps/25)
  Base Rate: $0.01 for 1024x1024 pixels with 25 steps.*/

const calculatePrice = (rate: number, width: number, height: number, steps: number) => {
  return rate * (width / 1024) * (height / 1024) * (steps / 25)
}

export function PricingTab({ blok }: Props) {
  const [activeTab, setActiveTab] = useState(0);
  const [width, setWidth] = useState(1024)
  const [height, setHeight] = useState(1024)
  const [steps, setSteps] = useState(25)
  const [price, setPrice] = useState(0)

  const tabs: Tab[] = [
    {
      type: "calculator",
      blok: {
        _uid: "1",
        component: "icon-link",
        icon: {
          filename: "/images/svgs/use-cases-icon.svg",
        },
        link: [
          {
            text: "Text-to-text",
            url: "#",
          },
        ],
        text: "Generate visually rich images from descriptive text inputs for creative and illustrative tasks.",
      },
    },
    {
      type: "pricing",
      blok: {
        _uid: "1",
        component: "icon-link",
        icon: {
          filename: "/images/svgs/use-cases-icon.svg",
        },
        link: [
          {
            text: "Text-to-image",
            url: "#",
          },
        ],
        text: "Generate visually rich images from descriptive text inputs for creative and illustrative tasks.",
      },
    },
    {
      type: "calculator",
      blok: {
        _uid: "1",
        component: "icon-link",
        icon: {
          filename: "/images/svgs/use-cases-icon.svg",
        },
        link: [
          {
            text: "VLMs",
            url: "#",
          },
        ],
        text: "Generate visually rich images from descriptive text inputs for creative and illustrative tasks.",
      },
    },
    {
      type: "calculator",
      blok: {
        _uid: "1",
        component: "icon-link",
        icon: {
          filename: "/images/svgs/use-cases-icon.svg",
        },
        link: [
          {
            text: "Text-to-audio",
            url: "#",
          },
        ],
        text: "Generate visually rich images from descriptive text inputs for creative and illustrative tasks.",
      },
    },
  ];

  useEffect(() => {
    const baseRate = Number(blok.tabs[activeTab].base_rate)

    if (!baseRate) return 

    const newPrice = calculatePrice(baseRate, width, height, steps)

    setPrice(newPrice)
  }, [width, height, steps, setPrice, activeTab, blok])

 

  return (
    <section className="inference__pricing-tab layout-grid ">
      <div className="inference__pricing-tab__wrapper layout-grid-inner border-gray">
        <div className="tabs">
          {blok.tabs.map((item: Blok, i: number) => (
            <Button
              className="border-gray"
              key={i}
              label={item.tab}
              type={
                activeTab === i ? ButtonType.TINY_PURPLE : ButtonType.TINY_BLACK
              }
              callback={() => setActiveTab(i)}
            />
          ))}
        </div>
        <div className="title">
          <TitleBlok
            centered
            eyebrow={blok.tabs[activeTab].eyebrow}
            title={blok.tabs[activeTab].title}
            text={blok.tabs[activeTab].text}
          />
        </div>
        <div className="inference__pricing-tab__columns layout-grid border-gray">
          <div className="type">
            {blok.tabs[activeTab].links.map((item: Blok, i: number) => (
              <IconLink blok={item} key={i} />
            ))}
          </div>
          <div className="inner border-gray">
            {!!Number(blok.tabs[activeTab].base_rate) && (
              <div className="calculator">
                <div className="calculator__header text-gray border-gray">
                  <Label>Pricing Calculator</Label>
                  <p className="p-s">
                    Generate visually rich images from descriptive text inputs
                    for creative and illustrative tasks.
                  </p>
                </div>
                <div className="calculator__body">
                  <div className="calculator__body__form layout-grid-inner">
                    <div>
                      <div className="form-input">
                        <label>width</label>
                        <input
                          placeholder="1024"
                          className="bg-gray"
                          value={width}
                          type="number"
                          onChange={e => setWidth(Number(e.target.value))}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="form-input">
                        <label>height</label>
                        <input
                          type="number"
                          placeholder="1024"
                          className="bg-gray"
                          value={height}
                          onChange={e => setHeight(Number(e.target.value))}
                        />
                      </div>
                    </div>
                    {/* <div>
                      <div className="form-input">
                        <label>model type</label>
                        <input
                          type="text"
                          placeholder="SD Family"
                          className="bg-gray"
                          disabled
                          value="SD Family"
                        />
                      </div>
                    </div> */}
                    <div>
                      <div className="form-input">
                        <label>steps</label>
                        <input
                          type="number"
                          placeholder="25"
                          className="bg-gray"
                          value={steps}
                          onChange={e => setSteps(Number(e.target.value))}
                        />
                      </div>
                    </div>
                    <div className="full">
                      <div className="form-price bg-gray border-gray">
                        <div className="form-price--gradient" />
                        <label>Estimated price</label>
                        <p className="p-s">${price}/image</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {!Number(blok.tabs[activeTab].base_rate) && (
              <div className="pricing">
                <div className="pricing__header layout-grid-inner text-gray border-gray">
                  {blok.tabs[activeTab].table.thead.map((item: Blok, i: number) => (
                    <Label key={i}>{item.value}</Label>
                  ))}
                </div>
                <div className="pricing__body">
                  {blok.tabs[activeTab].table.tbody.map((item: Blok, i: number) => (
                    <div key={i} className="pricing__body__grid layout-grid-inner border-gray">
                      <div className="grid-item">
                        <p className="p-s">{item.body[0].value}</p>
                      </div>
                      <div className="grid-item">
                        <label>{item.body[1].value}</label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="row">
              <ButtonRender buttons={blok.tabs[activeTab].button}/>
              <p className="p-t text-gray">{blok.tabs[activeTab].disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
