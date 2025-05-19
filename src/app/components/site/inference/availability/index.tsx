import { TitleBlok } from "@/app/components/common/title-blok";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import "./style.scss";
import { Blok } from "@/libs/types/const";

type InferenceAvailabilityProps = {
  blok: Blok
}

export default function InferenceAvailability({ blok }: InferenceAvailabilityProps) {
  return (
    <section className="inference-availability layout-grid">
      <div className="inference-availability__wrapper layout-grid-inner">
        <TitleBlok
          eyebrow={blok.eyebrow}
          title={blok.title}
          buttons={blok.buttons}
        />
        <div className="logo-grid">
          <div>
            <div className="logo-grid--item border-gray"></div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "16/9",
              }}
            >
              <VectorGraphic svg={blok.logos[0]?.filename} />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/1",
              }}
            >
              <VectorGraphic svg={blok.logos[1]?.filename} />
            </div>
          </div>
          <div>
            <div className="logo-grid--item border-gray"></div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/.5",
              }}
            >
              <VectorGraphic svg={blok.logos[2]?.filename} />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "3/2",
              }}
            >
              <VectorGraphic svg={blok.logos[3]?.filename} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
