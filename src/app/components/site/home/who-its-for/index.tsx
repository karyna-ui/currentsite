"use client";

import Squares from "@/app/components/common/utils/squares";
import { Button } from "@/app/components/globals/button";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { ButtonType } from "@/libs/types/const";
import type { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

export function WhoItsFor() {
  const context = useStoryblokContext();
  const blok = context?.blok as Blok | undefined;

  if (!blok) return null;

  const audiences = (blok.audiences ?? []) as Blok[];

  return (
    <section className="whoItsFor" {...storyblokEditable(blok)}>
      <Squares top />
      <div className="layout-grid">
        <div className="whoItsFor__header">
          {blok.eyebrow && <Label>{blok.eyebrow}</Label>}
          <h2 className="whoItsFor__title t-h2">
            {blok.title_pre}
            {blok.title_accent && (
              <span className="whoItsFor__accent">{blok.title_accent}</span>
            )}
            {blok.title_post}
          </h2>
        </div>

        <div className="whoItsFor__media" aria-hidden>
          <img src="/textures/planes-light-bg.png" alt="" loading="lazy" decoding="async" />
        </div>

        <ul className="whoItsFor__list">
          {audiences.map((a) => (
            <li className="whoItsFor__row" key={a._uid}>
              <Label readonly className="whoItsFor__rowLabel">
                {a.title}
              </Label>
              <h3 className="whoItsFor__rowSubtitle">{a.subtitle}</h3>
              <p className="whoItsFor__rowDesc p-s">{a.description}</p>
              {a.cta_label && a.cta_url && (
                <div className="whoItsFor__cta">
                  <Button
                    label={a.cta_label}
                    href={a.cta_url}
                    type={ButtonType.SECONDARY}
                    small
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
