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

// Hidden from the Inference page (per request). Set to false to show it again.
const HIDDEN = true;

// Card layout (option A): heading on the left, then one thin-outline card per
// tier (name, pricing model, limits, included features, button), the middle
// tier picked out in purple. Works the same on phones (cards stack), so the
// mobile table variant isn't used. Set to false for the comparison table.
const CARD_LAYOUT = true;

// Middle tier is the highlighted one, as in the table.
const HIGHLIGHT_TIER = 1;

function TierCards({ blok }: { blok: Blok }) {
  const tiers: Blok[] = blok.tiers ?? [];

  return (
    <section className="pricing-table pricing-cards layout-grid" {...storyblokEditable(blok)}>
      <div className="pricing-cards__head">
        <TitleBlok eyebrow={blok.eyebrow} title={blok.title} text={blok.text} />
      </div>
      <div className="pricing-cards__grid">
        {tiers.map((tier: Blok, i: number) => {
          const features: [string, boolean, string?][] = [
            ["Dedicated support", Boolean(tier.dedicated_support), tier.dedicated_support],
            ["Dedicated instances", Boolean(tier.dedicated_instances)],
            ["Fine tuning services", Boolean(tier.fine_tuning_services)],
            ["Full control over data", Boolean(tier.full_control_over_data)],
          ];
          return (
            <article
              key={tier._uid ?? i}
              className={i === HIGHLIGHT_TIER ? "pricing-card is-featured" : "pricing-card"}
            >
              <div className="pricing-card__head">
                <h3 className="pricing-card__title">{tier.title}</h3>
                {tier.pricing_model && <p className="pricing-card__model">{tier.pricing_model}</p>}
              </div>

              <dl className="pricing-card__specs">
                <div>
                  <dt>Rate limit</dt>
                  <dd>{tier.rate_limit}</dd>
                </div>
                <div>
                  <dt>IP address limit</dt>
                  <dd>{tier.ip_address_limit}</dd>
                </div>
                <div>
                  <dt>Access to AI models</dt>
                  <dd>{tier.access_to_ai_models}</dd>
                </div>
              </dl>

              <ul className="pricing-card__features">
                {features.map(([label, included, detail]) => (
                  <li key={label} className={included ? "is-included" : "is-excluded"}>
                    <span className="pricing-card__mark" aria-hidden>
                      {included ? "✓" : "–"}
                    </span>
                    <span>
                      {label}
                      {detail && <span className="pricing-card__detail"> · {detail}</span>}
                      <span className="sr-only">{included ? " (included)" : " (not included)"}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pricing-card__cta">
                <ButtonRender buttons={tier.button} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function PricingTable() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  const [mounted, setMounted] = useState(false)
  const isDesktop = useBreakpoints();

  useEffect(() => {
    setMounted(true)
  }, [])

  if (HIDDEN) return null;

  if (CARD_LAYOUT) return blok ? <TierCards blok={blok} /> : null;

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
