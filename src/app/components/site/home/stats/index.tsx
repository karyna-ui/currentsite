import Squares from "@/app/components/common/utils/squares";
import "./style.scss";

export function HomeStats() {
  return (
    <section className="home-stats">
      <div className="layout-grid-large">
        <Squares bottom />
        <div className="home-stats__media">
          <div className="home-stats__media__content">
            <p className="h1">Hyperbolic Works, No Hyperbole</p>
          </div>
        </div>
        <div className="home-stats__list">
          {[...Array(4)].map((_, i) => (
            <div key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

