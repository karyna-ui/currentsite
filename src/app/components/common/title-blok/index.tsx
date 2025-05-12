"use client";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { Blok, ButtonType } from "@/libs/types/const";
import clsx from "clsx";
import { Button } from "../../globals/button";
import { Label } from "../../globals/label";
import { Link } from "../../globals/link";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

interface TitleBlokProps {
  centered?: boolean;
  small?: boolean;
  eyebrow?: string;
  text?: string;
  buttons?: Blok[];
  title?: object | string;
}

export function TitleBlok({
  centered,
  eyebrow,
  text,
  title,
  buttons,
  small,
}: TitleBlokProps) {
  return (
    <div className={clsx("title-blok", { "title-blok--centered": centered })}>
      {eyebrow ? <Label>{eyebrow}</Label> : null}
      <span className={small ? "t-h3" : "t-h2"}>
        <LetterReveal trigger>
          <span>
            <StoryblokRichText content={title} />
          </span>
        </LetterReveal>
      </span>
      <p className="p-n">
        <LetterReveal trigger>
          <span>{text}</span>
        </LetterReveal>
      </p>
      <div className="title-blok__actions">
        {buttons?.map((item, index) => {
          if (item.type === "link") {
            return (
              <Link key={index} href={item.link[0].url.url}>
                {item.link[0].text}
              </Link>
            );
          }
          return (
            <Button
              key={index}
              href={item.link[0].url.url}
              label={item.link[0].text}
              type={ButtonType[item.type as keyof typeof ButtonType]}
            />
          );
        })}
      </div>
    </div>
  );
}
