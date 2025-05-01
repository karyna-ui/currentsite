import { ButtonType } from "@/libs/types/const";
import { Button } from "../../globals/button";
import "./style.scss";

export function EndPage() {
  return (
    <div className="end-page layout-grid">
      <div className="end-page__content">
        <p className="t-h3 end-page__content--title">
          This page has ended, but you can get started
        </p>
        <div className="end-page__content--actions">
          <Button label="Deploy GPUs" type={ButtonType.PURPLE} />
          <Button label="Run Inference" type={ButtonType.SECONDARY} />
        </div>
      </div>
    </div>
  );
}
