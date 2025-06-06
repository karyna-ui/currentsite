import { TitleBlok } from "@/app/components/common/title-blok";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import "./style.scss";
import { Blok } from "@/libs/types/const";
import { IconLink } from "@/app/components/common/icon-link";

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
            <div 
              className="logo-grid--item border-gray"
              style={{
                aspectRatio: "16/9",
              }}
            />
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/.5",
              }}
            >
              <VectorGraphic svg={blok.logos[0]?.filename} />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "16/9",
              }}
            >
              <VectorGraphic svg={blok.logos[1]?.filename} />
            </div>
          </div>
          <div>
            <div 
              className="logo-grid--item border-gray" 
              style={{
                aspectRatio: "16/9",
              }}
            />
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/1",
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
        <div className="inference-availability__links">
          {blok.stats?.map((item: Blok, i: number) => (
            <IconLink blok={item} key={item._uid} delay={i * 1} simple />
          ))}
        </div>
      </div>
    </section>
  );
}
