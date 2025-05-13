"use client";
import { Blok, ButtonType } from "@/libs/types/const";
import { Button } from "../../globals/button";
import { LetterReveal } from "../animations/letter-reveal";
import { Link } from "../../globals/link";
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
            {blok.buttons?.map((item: Blok, index: number) => {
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
    </div>
  );
}
