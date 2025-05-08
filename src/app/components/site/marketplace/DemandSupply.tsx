"use client";
import { ButtonType } from "@/libs/types/const";
import clsx from "clsx";
import { TitleBlok } from "../../common/title-blok";
import { Button } from "../../globals/button";
import { Label } from "../../globals/label";
import { VectorGraphic } from "../../globals/vector-graphic";
import "./style.scss";

export default function DemandSupply() {
  return (
    <section className="marketplace-ds">
      <div className="layout-grid">
        <div className="marketplace-ds__wrapper border-gray">
          <TitleBlok
            eyebrow="Demand"
            title={{
              content: [
                {
                  type: "text",
                  text: "Rent and ",
                },
                {
                  type: "text",
                  marks: [{ type: "underline" }],
                  text: "Accelerate",
                },
              ],
            }}
            text="Boost your AIprojects with high-performance GPUs at affordable rates."
          />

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
                  Note: Pricing is refreshed weekly based on the best available
                  rates from suppliers on our platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
