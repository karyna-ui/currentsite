import { A } from "@/app/components/globals/a-div";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import type { Blok } from "@/libs/types/const";
import "./style.scss";

export function HomeTierCards({ tiers }: { tiers?: Blok[] }) {
  if (!tiers?.length) return null;

  return (
    <div className="tierCards layout-grid">
      <div className="tierCards__grid">
        {tiers.map((tier) => (
          <A key={tier._uid} href={tier.href as string} className="tierItem">
            <div className="tierItem__icon">
              <VectorGraphic svg={tier.icon} />
            </div>
            <div className="tierItem__text">
              <span className="tierItem__title">
                {tier.title}
                <svg
                  className="tierItem__arrow"
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden
                >
                  <path
                    d="M5 11L11 5M11 5H6M11 5V10"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <p className="tierItem__desc">{tier.description}</p>
            </div>
          </A>
        ))}
      </div>
    </div>
  );
}
