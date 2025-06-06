"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import ButtonRender from "@/app/components/globals/button-render";
import { Label } from "@/app/components/globals/label";
import { Blok } from "@/libs/types/const";
import { useState } from "react";
import "./style.scss";

type Props = {
  blok: Blok;
};

const Check = () => {
  return <img src="/images/svgs/check.svg" />;
};

const X = () => {
  return <img src="/images/svgs/x.svg" />;
};

export default function Mobile({ blok }: Props) {
  const [active, setActive] = useState(0);

  return (
    <section className="pricing-table">
      <TitleBlok
        centered
        eyebrow={blok.eyebrow}
        title={blok.title}
        text={blok.text}
      />
      <div className="track">
        <div className="inner">
          {blok.tiers.map((item: Blok, i: number) => (
            <div key={i} onClick={() => setActive(i)}>
              {item.title}
            </div>
          ))}
        </div>
      </div>
      <div className="tier-wrapper">
        {blok.tiers.map((item: Blok, i: number) => (
          <div className={`tier ${active === i && "active"}`} key={i}>
            <ul className="tier-list border-gray">
              <li className="border-gray">
                <Label>rate limit</Label>
                <span>{item.rate_limit}</span>
              </li>
              <li className="border-gray">
                <Label>ip address limit</Label>
                <span>{item.ip_address_limit}</span>
              </li>
              <li className="border-gray">
                <Label>access to ai models</Label>
                <span>{item.access_to_ai_models}</span>
              </li>
              <li className="border-gray">
                <Label>pricing model</Label>
                <span>{item.pricing_model}</span>
              </li>
              <li className="border-gray">
                <Label>dedicated support</Label>
                <span>
                  {item.dedicated_support ? item.dedicated_support : <X />}
                </span>
              </li>
              <li className="border-gray">
                <Label>dedicated instances</Label>
                <span>{item.dedicated_instances ? <Check /> : <X />}</span>
              </li>
              <li className="border-gray">
                <Label>fine-tuning services</Label>
                <span>{item.fine_tuning_services ? <Check /> : <X />}</span>
              </li>
              <li className="border-gray">
                <Label>full control over your data</Label>
                <span>{item.full_control_over_data ? <Check /> : <X />}</span>
              </li>
            </ul>
            <ButtonRender buttons={item.button} />
          </div>
        ))}
      </div>
    </section>
  );
}
