"use client";
import { forwardRef } from "react";
import { Label } from "../../globals/label";
import "./style.scss";

interface CardProps extends React.HTMLProps<HTMLDivElement> {
  index: string;
  feature?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  props,
  ref
) {
  const { index, feature, ...rest } = props;

  return (
    <>
      {!feature && (
        <div ref={ref} {...rest} className="card layout-grid">
          <Label className="card__index" readonly>
            {index}
          </Label>
          <div className="card__content">
            <div className="card__content__text">
              <p className="t-h3">Become GPU rich</p>
              <p className="p-n">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, quos.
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
      )}
      {feature && (
        <div ref={ref} {...rest} className="feature layout-grid">
          <div className="feature__index">
            <Label contrast>{index}</Label>
          </div>
          <div className="feature__content">
            <div className="feature__content__text">
              <p className="t-h3">Become GPU rich</p>
              <p className="p-n">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Quisquam, quos.
              </p>
            </div>
          </div>
          <div className="feature__image">
            <div className="feature__image__wrapper"></div>
          </div>
        </div>
      )}
    </>
  );
});
