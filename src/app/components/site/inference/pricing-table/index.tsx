"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import ButtonRender from "@/app/components/globals/button-render";
import { Label } from "@/app/components/globals/label";
import useBreakpoints from "@/hooks/useBreakpoints";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import { useEffect, useState } from "react";
import Mobile from "./mobile";
import "./style.scss";

const Check = () => {
  return <img src="/images/svgs/check.svg" />;
};

const X = () => {
  return <img src="/images/svgs/x.svg" />;
};

export default function PricingTable() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  const [mounted, setMounted] = useState(false)
  const isDesktop = useBreakpoints();

  useEffect(() => {
    setMounted(true)
  }, [])

  if (mounted && !isDesktop) return <Mobile blok={blok} />;

  if (!blok) return null

  return (
    <section className="pricing-table layout-block" {...storyblokEditable(blok)}>
      <TitleBlok
        centered
        eyebrow={blok.eyebrow}
        title={blok.title}
        text={blok.text}
      />
      <table>
        <tbody>
          <tr>
            <th></th>
            {blok.tiers.map((item: Blok, i: number) => (
              <th key={i} className="h3 title">
                {item.title}
              </th>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>Rate Limit</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.rate_limit}</td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>ip address limit</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.ip_address_limit}</td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>access to ai models</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.access_to_ai_models}</td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>pricing model</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.pricing_model}</td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>dedicated support</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>
                {item.dedicated_support ? item.dedicated_support : <X />}
              </td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>dedicated instances</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.dedicated_instances ? <Check /> : <X />}</td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>fine tuning services</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.fine_tuning_services ? <Check /> : <X />}</td>
            ))}
          </tr>
          <tr>
            <td>
              <Label readonly>full control over data</Label>
            </td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>{item.full_control_over_data ? <Check /> : <X />}</td>
            ))}
          </tr>
          <tr>
            <td></td>
            {blok.tiers.map((item: Blok, i: number) => (
              <td key={i}>
                <ButtonRender buttons={item.button} />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </section>
  );
}
