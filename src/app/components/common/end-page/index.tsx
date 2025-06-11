"use client";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import ButtonRender from "../../globals/button-render";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

export function EndPage() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null

  return (
    <div className="end-page layout-grid" {...storyblokEditable(blok)}>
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
