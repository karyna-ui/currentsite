"use client";
import { A } from "@/app/components/globals/a-div";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { ThemeContext } from "@/hooks/ThemeProvider";
import { useContext } from "react";
import "./style.scss";

interface IconLinkProps {
  href: string;
}

export function IconLink({ href }: IconLinkProps) {
  const { toggleTheme, theme } = useContext(ThemeContext);

  return (
    <A className="icon-link" href={href} onClick={toggleTheme}>
      <div
        className={`icon-link__icon ${
          theme === "dark"
            ? "bg-fill-dark-5 border-dark-15"
            : "bg-lightgray border-light-15"
        }`}
      >
        <VectorGraphic svg="/images/svgs/placeholder-icon.svg" />
      </div>
      <div className="icon-link__text">
        <p className="p-m hl">Serverless Inference</p>
        <p className="p-s">
          Access latest state-of-the-art AI models in one click
        </p>
      </div>
    </A>
  );
}
