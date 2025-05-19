"use client";
import { Blok } from "@/libs/types/const";
import { LetterReveal } from "../animations/letter-reveal";
import ButtonRender from "../../globals/button-render";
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
          <ButtonRender buttons={blok.buttons}/>
        </div>
      </div>
    </div>
  );
}
