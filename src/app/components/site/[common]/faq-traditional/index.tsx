"use client";

import { FaqTraditionalClient } from "./client";
import "./style.scss";

export function FaqTraditional() {
  return (
    <section className="faq-traditional">
      <div className="layout-grid-large">
        <FaqTraditionalClient />
      </div>
    </section>
  );
}
