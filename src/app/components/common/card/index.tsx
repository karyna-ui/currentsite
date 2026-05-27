"use client";
import { useTheme } from "@/hooks/ThemeProvider";
import { Blok } from "@/libs/types/const";
import { forwardRef } from "react";
import { Label } from "../../globals/label";
import StoryblokMedia from "../../globals/storyblok-media";
import Squares from "../utils/squares";
import "./style.scss";
import ModelsAsset from "../models-asset";

interface CardProps extends React.HTMLProps<HTMLDivElement> {
  index: string;
  feature?: boolean;
  blok?: Blok;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  props,
  ref
) {
  const { index, feature, blok, ...rest } = props;

  const { theme } = useTheme();

  const hasMedia = (
    blok?.media_light[0]?.image?.filename || 
    blok?.media_dark[0]?.image?.filename || 
    blok?.media_light[0]?.video?.filename || 
    blok?.media_dark[0]?.video?.filename
  )

  return (
    <>
      {!feature && (
        <div ref={ref} {...rest} className="card layout-grid">
          <Label className="card__index" readonly>
            {index}
          </Label>
          <div className="card__content">
            <div className="card__content__text">
              <p className="t-h3">{blok?.title}</p>
              <p className="p-n">{blok?.text}</p>
              {blok?.stats?.length && (
                <div className="properties layout-grid-inner">
                  {blok?.stats.map(
                    (stat: { title: string; text: string }, i: number) => (
                      <div key={i} className="property">
                        <span className="p-s">{stat.title}</span>
                        <span className="mono">{stat.text}</span>
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="card__image">
            <div className="card__image__wrapper">
              {hasMedia &&
                <>
                  {theme === "light" && (
                    <StoryblokMedia blok={blok?.media_light?.[0]} />
                  )}
                  {theme === "dark" && (
                    <StoryblokMedia blok={blok?.media_dark?.[0]} />
                  )}
                </>
              }
              {!hasMedia &&
                <>
                  <ModelsAsset/>
                </>
              }
              <Squares top bottom />
            </div>
          </div>
        </div>
      )}
      {feature && (
        <div ref={ref} {...rest} className="feature layout-grid">
          <div className="feature__index">
            <Label contrast>{index}</Label>
          </div>
          <div className="feature__content">
            <div className="feature__content__text">
              <p className="t-h3">{blok?.title}</p>
              <p className="p-n">{blok?.text}</p>
            </div>
          </div>
          <div className="feature__image">
            <div className="feature__image__wrapper">
              {hasMedia &&
                <>
                  {theme === "light" && (
                    <StoryblokMedia blok={blok?.media_light?.[0]} />
                  )}
                  {theme === "dark" && (
                    <StoryblokMedia blok={blok?.media_dark?.[0]} />
                  )}
                </>
              }
              {!hasMedia &&
                <>
                  <ModelsAsset/>
                </>
              }
              <Squares top bottom />
            </div>
          </div>
        </div>
      )}
    </>
  );
});
