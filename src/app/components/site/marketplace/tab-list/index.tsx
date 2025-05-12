"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import { ButtonType } from "@/libs/types/const";
import clsx from "clsx";
import { useState } from "react";
import { Button } from "../../../globals/button";
import { Label } from "../../../globals/label";
import { VectorGraphic } from "../../../globals/vector-graphic";
import "./style.scss";

export default function TabList() {
  const [isDemand, setIsDemand] = useState(true);

  return (
    <section className="marketplace-ds">
      <div className="layout-grid">
        <div className="marketplace-ds__wrapper border-gray">
          <div className="marketplace-ds__tab">
            <Button
              small
              label="Demand"
              type={isDemand ? ButtonType.TINY_PURPLE : ButtonType.TINY_BLACK}
              callback={() => setIsDemand(true)}
            />
            <Button
              small
              label="Supply"
              type={isDemand ? ButtonType.TINY_BLACK : ButtonType.TINY_PURPLE}
              callback={() => setIsDemand(false)}
            />
          </div>

          <TitleBlok
            eyebrow={isDemand ? "Demand" : "Supply"}
            title={{
              content: [
                {
                  type: "text",
                  text: isDemand ? "Rent and " : "Share and ",
                },
                {
                  type: "text",
                  marks: [{ type: "underline" }],
                  text: isDemand ? "Accelerate" : "Earn",
                },
              ],
            }}
            text={
              isDemand
                ? "Boost your AI projects with high-performance GPUs at affordable rates."
                : "Monetize your idle compute and earn more with flexible payment options."
            }
          />

          {isDemand && (
            <div className="marketplace-ds__content border-gray">
              <div className="d-cards-wrapper border-gray">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="card bg-gray" key={index}>
                    <Label contrast>
                      {(index + 1).toString().padStart(2, "0")}
                    </Label>
                    <p className="p-m">
                      Maximize flexibility with our pay-as-you-go plans
                    </p>
                  </div>
                ))}
              </div>
              <div className="d-list-wrapper">
                <div className="row title border-gray">
                  <Label>GPU Type</Label>
                  <Label>Prices Start From (per GPU hour)</Label>
                </div>

                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="row item border-gray" key={index}>
                    <div>
                      <VectorGraphic
                        className="svg-fill"
                        svg="/images/svgs/brands/nvidia.svg"
                      />
                      <p className="p-s">H100 SXM</p>
                    </div>
                    <p className={clsx("caption", index === 2 && "na")}>
                      {index === 2 ? "N/A" : "$1.50 / HR"}
                    </p>
                  </div>
                ))}

                <div className="row actions border-gray">
                  <Button small label="Rent GPU" type={ButtonType.PURPLE} />
                  <p className="p-s text-gray">
                    Note: Pricing is refreshed weekly based on the best
                    available rates from suppliers on our platform.
                  </p>
                </div>
              </div>
            </div>
          )}

          {!isDemand && (
            <div className="marketplace-ds__content border-gray">
              <div className="d-cards-wrapper border-gray">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="card bg-gray" key={index}>
                    <Label contrast>
                      {(index + 1).toString().padStart(2, "0")}
                    </Label>
                    <p className="p-m">
                      Maximize flexibility with our pay-as-you-go plans
                    </p>
                  </div>
                ))}
              </div>
              <div className="d-list-wrapper supply">
                <div className="row title border-gray">
                  <Label>GPU Type</Label>
                  <Label>Max Rental Payment*</Label>
                  <Label>Idle Reward</Label>
                </div>

                {Array.from({ length: 4 }).map((_, index) => (
                  <div className="row item border-gray" key={index}>
                    <div>
                      <VectorGraphic
                        className="svg-fill"
                        svg="/images/svgs/brands/nvidia.svg"
                      />
                      <p className="p-s">H100 SXM</p>
                    </div>
                    <p className={clsx("caption")}>$1.50 / HR</p>
                    <p className={clsx("caption")}>320 points/hour</p>
                  </div>
                ))}

                <div className="row actions border-gray">
                  <Button small label="Rent GPU" type={ButtonType.PURPLE} />
                  <p className="p-s text-gray">
                    Note: Pricing is refreshed weekly based on the best
                    available rates from suppliers on our platform.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
