"use client";
import { forwardRef } from "react";
import "./style.scss";

export const Card = forwardRef<HTMLDivElement, React.HTMLProps<HTMLDivElement>>(
  function Card(props, ref) {
    return (
      <div ref={ref} {...props} className="card layout-grid">
        <div className="card__content">
          <div className="card__content__text">
            <p className="t-h3">Become GPU rich</p>
            <p className="p-n">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos.
            </p>
            <div className="properties layout-grid-inner">
              {[...Array(3)].map((_, i) => (
                <div key={i}>
                  <span className="p-s">RTX 4090s</span>
                  <span className="mono">$0.35/hr</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card__image">
          <div className="card__image__wrapper"></div>
        </div>
      </div>
    );
  }
);
