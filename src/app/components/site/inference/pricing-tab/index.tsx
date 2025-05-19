"use client";
import { IconLink } from "@/app/components/common/icon-link";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Button } from "@/app/components/globals/button";
import { Label } from "@/app/components/globals/label";
import { Blok, ButtonType } from "@/libs/types/const";
import { useRef, useState } from "react";
import "./style.scss";

type Tab = {
  type: "calculator" | "pricing";
  blok: Blok;
};

export function PricingTab() {
  const [activeTab, setActiveTab] = useState(0);
  const index = useRef(0);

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
      type: "calculator",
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

  return (
    <section className="inference__pricing-tab layout-grid ">
      <div className="inference__pricing-tab__wrapper layout-grid-inner border-gray">
        <div className="tabs">
          {tabs.map((tab, i) => (
            <Button
              className="border-gray"
              key={i}
              label={tab.blok.link[0].text}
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
            eyebrow="text-to-text"
            title="Pricing"
            text="Explore our range of AI models tailored for diverse language tasks and applications. From specialized instruction-following models to versatile base models, find the right tool for your AI needs."
          />
        </div>
        <div className="inference__pricing-tab__columns layout-grid border-gray">
          <div className="type">
            <IconLink blok={tabs[activeTab].blok} />
          </div>
          <div className="content border-gray">
            {tabs[index.current].type === "calculator" && (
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
                          type="text"
                          placeholder="1024"
                          className="bg-gray"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="form-input">
                        <label>height</label>
                        <input
                          type="text"
                          placeholder="1024"
                          className="bg-gray"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="form-input">
                        <label>model type</label>
                        <input
                          type="text"
                          placeholder="SD Family"
                          className="bg-gray"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="form-input">
                        <label>steps</label>
                        <input
                          type="text"
                          placeholder="25"
                          className="bg-gray"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
