import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import "./style.scss";

export function HomeServices() {
  return (
    <section className="home-services">
      <div className="layout-block">
        <Squares top />
        <TitleBlok centered />
      </div>
      <div className="home-services__content layout-grid">
        <div className="service-card">
          <div className="service-card__content layout-grid-inner">
            <div className="service-card__content--image"></div>
            <div className="service-card__content--text">
              <p className="t-h3">Dedicated hosting</p>
              <p className="p-s">
                Run LLMs, VLMs, or diffusion models on single-tenant GPUs with
                private endpoints. Bring your own weights or use open models.
                Full control, hourly pricing. Ideal for 24/7 inference or 100K+
                tokens/min workloads.
              </p>
            </div>
          </div>
        </div>
        <div className="service-card">
          <div className="service-card__content layout-grid-inner">
            <div className="service-card__content--image"></div>
            <div className="service-card__content--text">
              <p className="t-h3">Dedicated hosting</p>
              <p className="p-s">
                Run LLMs, VLMs, or diffusion models on single-tenant GPUs with
                private endpoints. Bring your own weights or use open models.
                Full control, hourly pricing. Ideal for 24/7 inference or 100K+
                tokens/min workloads.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
