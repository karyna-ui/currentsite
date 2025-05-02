"use client";
import { ButtonType } from "@/libs/types/const";
import clsx from "clsx";
import { Button } from "../../globals/button";
import { Label } from "../../globals/label";
import { Link } from "../../globals/link";
import { LetterReveal } from "../animations/letter-reveal";
import "./style.scss";
interface TitleBlokProps {
  centered?: boolean;
}

export function TitleBlok({ centered }: TitleBlokProps) {
  return (
    <div className={clsx("title-blok", { "title-blok--centered": centered })}>
      <Label>GPU MARKETPLACE</Label>
      <p className="t-h2">
        <LetterReveal trigger>
          <span>
            Spin Up Affordable <u>GPUs On-Demand</u>
          </span>
        </LetterReveal>
      </p>
      <p className="p-n">
        <LetterReveal trigger>
          <span>
            Hyperbolic provides a global network of compute to unlock tap-and-go
            GPU rentals at the lowest prices. Start in seconds, and keep
            running.
          </span>
        </LetterReveal>
      </p>
      <div className="title-blok__actions">
        <Button label="Label" type={ButtonType.PURPLE} />
        <Link href="#">Learn More About us</Link>
      </div>
    </div>
  );
}
