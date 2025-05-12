import { TitleBlok } from "@/app/components/common/title-blok";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import "./style.scss";

export default function InferenceAvailability() {
  return (
    <section className="inference-availability layout-grid">
      <div className="inference-availability__wrapper layout-grid-inner">
        <TitleBlok
          eyebrow="Availability"
          title={{
            content: [{ type: "text", text: "Where Inference Happens" }],
          }}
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
              <VectorGraphic svg="/images/svgs/investors/ch1.svg" />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/1",
              }}
            >
              <VectorGraphic svg="/images/svgs/investors/bankless.svg" />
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
              <VectorGraphic svg="/images/svgs/investors/lightspeed.svg" />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "3/2",
              }}
            >
              <VectorGraphic svg="/images/svgs/investors/samsung-next.svg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
