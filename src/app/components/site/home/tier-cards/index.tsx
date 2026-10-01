import { A } from "@/app/components/globals/a-div";
import type { Blok } from "@/libs/types/const";
import "./style.scss";

export function HomeTierCards({ tiers }: { tiers?: Blok[] }) {
  if (!tiers?.length) return null;

  return (
    <div className="tierCards layout-grid">
      <div className="tierCards__grid">
        {tiers.map((tier, i) => (
          <A key={tier._uid} href={tier.href as string} className="tierItem">
            <span className="tierItem__index" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="tierItem__title">{tier.title}</span>
            <p className="tierItem__desc">{tier.description}</p>
          </A>
        ))}
      </div>
    </div>
  );
}
