"use client";
import React, { HTMLAttributes } from "react";
import { Label } from "../../globals/label";
import { VectorGraphic } from "../../globals/vector-graphic";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";
interface AudioProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  label?: string;
  title?: string;
  caption?: string;
}

export function Audio({ label, title, caption, ...props }: AudioProps) {
  return (
    <section className="audio  layout-grid-large" {...props}>
      <div className="audio__wrapper layout-grid-inner">
        <div className="audio__wrapper__media">
          <Label fixed>{label}</Label>
          <p className="t-h2">
            <LetterReveal trigger>
              <span>{title}</span>
            </LetterReveal>
          </p>
          <div className="audio__wrapper__actions">
            <div className="icon play">
              <VectorGraphic svg="/images/svgs/audio-play.svg" />
            </div>
            <div className="icon volume">
              <VectorGraphic svg="/images/svgs/audio-volume.svg" />
            </div>
            <div className="bar">
              <div className="bar__progress">
                <div className="bar__progress--head" />
              </div>
            </div>
            <p className="caption">32% read</p>
          </div>
        </div>
        <div className="audio__wrapper__content">
          <p
            className="p-m"
            dangerouslySetInnerHTML={{ __html: caption || "" }}
          />
        </div>
      </div>
    </section>
  );
}
