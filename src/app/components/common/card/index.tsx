"use client";
import "./style.scss";

export function Card() {
  return (
    <div className="card layout-grid">
      <div className="card__content">
        <div className="card__content__text">
          <p className="t-h3">Become GPU rich</p>
          <p className="p-n">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
            quos.
          </p>
        </div>
      </div>
      <div className="card__image">
        <div className="card__image__wrapper"></div>
      </div>
    </div>
  );
}

