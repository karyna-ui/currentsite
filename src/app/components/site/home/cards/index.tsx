"use client";
import { Card } from "@/app/components/common/card";
import { TitleBlok } from "@/app/components/common/title-blok";
import "./style.scss";

export function HomeCards() {
  return (
    <section className="home-cards bg-black">
      <div className="home-cards__title layout-grid">
        <TitleBlok />
      </div>
      <div className="home-cards__content layout-grid">
        {[...Array(4)].map((_, i) => (
          <Card key={i} />
        ))}
      </div>
    </section>
  );
}

