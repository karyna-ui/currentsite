"use client";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import "./style.scss";

export function EndPage() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  return (
    <div>
      {/* <div className="end-page__content">
        <p className="t-h3 end-page__content--title">
          <LetterReveal trigger>
            <span>{blok.text}</span>
          </LetterReveal>
        </p>
        <div className="end-page__content--actions">
          <ButtonRender buttons={blok.buttons} />
        </div>
      </div> */}
    </div>
  );
}
