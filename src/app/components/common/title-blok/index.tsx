"use client";
import { ButtonType } from "@/libs/types/const";
import { Button } from "../../globals/button";
import { Link } from "../../globals/link";
import "./style.scss";

/*
interface TitleBlokProps {
  title: string;
  subtitle?: string;
  className?: string;
}*/

export function TitleBlok() {
  return (
    <div className="title-blok">
      <label>GPU MARKETPLACE</label>
      <p className="t-h2">
        Spin Up Affordable <u>GPUs On-Demand</u>
      </p>
      <p className="p-n">
        Hyperbolic provides a global network of compute to unlock tap-and-go GPU
        rentals at the lowest prices. Start in seconds, and keep running.
      </p>
      <div className="title-blok__actions">
        <Button label="Label" type={ButtonType.PURPLE} />
        <Link href="#">Learn More About us</Link>
      </div>
    </div>
  );
}

