"use client";
import { IconLink } from "@/app/components/common/icon-link";
import { TitleBlok } from "@/app/components/common/title-blok";
import { Button } from "@/app/components/globals/button";
import { Label } from "@/app/components/globals/label";
import { Blok, ButtonType } from "@/libs/types/const";
import { useState } from "react";
import "./style.scss";

type Tab = {
  type: "calculator" | "pricing";
  blok: Blok;
};

export function PricingTab() {
  const [activeTab, setActiveTab] = useState(0);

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
          <div className="inner border-gray">
            {tabs[activeTab].type === "calculator" && (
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
                    <div className="full">
                      <div className="form-price bg-gray border-gray">
                        <div className="form-price--gradient" />
                        <label>Estimated price</label>
                        <p className="p-s">$0.0100/image</p>
                      </div>
                    </div>
                    <div>
                      <div className="form-input actions">
                        <Button
                          label="Start Building"
                          type={ButtonType.PURPLE}
                        />
                      </div>
                    </div>
                    <div>
                      <div className="form-input actions">
                        <p className="p-t text-gray">
                          Base Rate for SD family and Flux Dev: $0.01 for
                          1024x1024 pixels with 25 steps. Base Rate for Flux
                          Pro: $0.05 for 1024x1024 pixels with 50 steps. Price
                          scales with image size and number of steps Formula:
                          Base Rate * (width/1024) * (height/1024) * (steps/25)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {tabs[activeTab].type === "pricing" && (
              <div className="pricing">
                <div className="pricing__header layout-grid-inner text-gray border-gray">
                  <Label>Model</Label>
                  <Label>Price</Label>
                </div>
                <div className="pricing__body">
                  <div className="pricing__body__grid layout-grid-inner border-gray">
                    <div className="grid-item">
                      <p className="p-s">Melo TTS</p>
                    </div>
                    <div className="grid-item">
                      <label>$0.0100/image</label>
                    </div>
                  </div>
                  <div className="pricing__body__grid layout-grid-inner border-gray">
                    <div className="grid-item">
                      <p className="p-s">Melo TTS</p>
                    </div>
                    <div className="grid-item">
                      <label>$0.0100/image</label>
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
