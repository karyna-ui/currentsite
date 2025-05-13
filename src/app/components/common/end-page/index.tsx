"use client";
import { Blok, ButtonType } from "@/libs/types/const";
import { Button } from "../../globals/button";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

type EndPageProps = {
  blok: Blok
}

export function EndPage({ blok } : EndPageProps) {
  return (
    <div className="end-page layout-grid">
      <div className="end-page__content">
        <p className="t-h3 end-page__content--title">
          <LetterReveal trigger>
            <span>{blok.text}</span>
          </LetterReveal>
        </p>
        <div className="end-page__content--actions">
          {blok.buttons.map((button: Blok, i: number) => (
            <Button 
              key={i} 
              label={button.link[0].text} 
              href={button.link[0].url} 
              type={ButtonType[button.type as keyof typeof ButtonType]} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}
