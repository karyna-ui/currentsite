"use client";
import { ButtonType } from "@/libs/types/const";
import { Button } from "../../globals/button";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";

export function EndPage() {
  return (
    <div className="end-page layout-grid">
      <div className="end-page__content">
        <p className="t-h3 end-page__content--title">
          <LetterReveal trigger>
            <span>This page has ended, but you can get started</span>
          </LetterReveal>
        </p>
        <div className="end-page__content--actions">
          <Button label="Deploy GPUs" type={ButtonType.PURPLE} />
          <Button label="Run Inference" type={ButtonType.SECONDARY} />
        </div>
      </div>
    </div>
  );
}
