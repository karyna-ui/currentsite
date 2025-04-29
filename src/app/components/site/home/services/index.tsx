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
    </section>
  );
}
