import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import "./style.scss";

export function HomeTestimonials() {
  return (
    <section className="home-testimonials">
      <div className="layout-grid">
        <Squares top />
        <div className="home-testimonials__title">
          <TitleBlok centered />
        </div>
      </div>
      <div className="layout-grid">
        <div className="home-testimonials__list">
          <div className="layout-grid-inner">
            <div className="home-testimonials__list--media">
              <div>
                <p className="p-m">Reynold Xin</p>
                <p className="p-s">
                  Co-Founder of Databricks Advisor to Hyperbolic
                </p>
              </div>
            </div>
            <div className="home-testimonials__list--content">
              <p className="p-l">
                Access to compute remains one of the biggest bottlenecks for
                democratizing AI. Hyperbolic Labs is revolutionizing the AI
                landscape by making compute more accessible than ever.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
