"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Arrow } from "@/app/components/globals/svg/arrow";
import { useRef } from "react";
import "./style.scss";

export function HomeTestimonials() {
  const active = useRef(0);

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
          <div className="testimonial-item layout-grid-inner">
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
      <div className="layout-block">
        <div className="home-testimonials__footer layout-grid-inner">
          <div className="footer-item prev"></div>
          <div className="footer-item current">
            <BtnIcon>
              <Arrow />
            </BtnIcon>
            <div className="footer-item__counter">
              {Array.from({ length: 6 }).map((_, index) => (
                <span
                  className={active.current === index ? "active" : ""}
                  key={index}
                />
              ))}
            </div>
            <BtnIcon flip>
              <Arrow />
            </BtnIcon>
          </div>
          <div className="footer-item next"></div>
        </div>
      </div>
    </section>
  );
}
