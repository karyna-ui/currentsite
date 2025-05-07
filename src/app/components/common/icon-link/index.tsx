"use client";
import { A } from "@/app/components/globals/a-div";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { ThemeContext } from "@/hooks/ThemeProvider";
import { useContext } from "react";
import { ContentReveal } from "../animations/content-reveal";
import "./style.scss";
import { Blok } from "@/libs/types/const";

interface IconLinkProps {
  blok: Blok
  delay?: number;
}

export function IconLink({ blok, delay }: IconLinkProps) {
  const { theme } = useContext(ThemeContext);

  const link = blok.link[0]

  return (
    <ContentReveal trigger delay={delay}>
      <A className="icon-link" href={link.url}>
        <div
          className={`icon-link__icon ${
            theme === "dark"
              ? "bg-fill-dark-5 border-dark-15"
              : "bg-lightgray border-light-15"
          }`}
        >
          <VectorGraphic svg={blok.icon.filename} />
        </div>
        <div className="icon-link__text">
          <p className="p-m hl">{link.text}</p>
          <p className="p-s">
            {blok.text}
          </p>
        </div>
      </A>
    </ContentReveal>
  );
}
