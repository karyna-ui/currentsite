"use client";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { Blok } from "@/libs/types/const";
import clsx from "clsx";
import ButtonRender from "../../globals/button-render";
import { Label } from "../../globals/label";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

interface TitleBlokProps {
  centered?: boolean;
  small?: boolean;
  eyebrow?: string;
  text?: string;
  buttons?: Blok[];
  title?: object | string;
  available?: boolean;
}

export function TitleBlok({
  centered,
  eyebrow,
  text,
  title,
  buttons,
  small,
  available,
}: TitleBlokProps) {
  return (
    <div className={clsx("title-blok", { "title-blok--centered": centered })}>
      {eyebrow && <Label available={available}>{eyebrow}</Label>}
      {title && (
        <span className={small ? "t-h3" : "t-h2"}>
          <LetterReveal trigger>
            <span>
              <StoryblokRichText blok={title} />
            </span>
          </LetterReveal>
        </span>
      )}
      {text && (
        <p className="p-n">
          <LetterReveal trigger>
            <span>{text}</span>
          </LetterReveal>
        </p>
      )}
      {buttons && buttons.length > 0 && (
        <div className="title-blok__actions">
          <ButtonRender buttons={buttons} />
        </div>
      )}
    </div>
  );
}
