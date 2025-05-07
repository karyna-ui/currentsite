import { A } from "@/app/components/globals/a-div";
import { Label } from "@/app/components/globals/label";
import { Marquee } from "@/app/components/globals/marquee";
import { Logo } from "@/app/components/globals/svg/logo";
import { Data } from "./data";
import "./style.scss";
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer--logo">
        <Logo simple />
      </div>
      <div className="layout-grid">
        <div className="footer--item">
          <Label fixed>socials</Label>
          <ul className="footer--item__list">
            {Data.socials.map((social) => (
              <li key={social.name}>
                <A href={social.url}>
                  <span>{social.name}</span>
                </A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer--item">
          <Label fixed>pages</Label>
          <ul className="footer--item__list">
            {Data.menu.map((item) => (
              <li key={item.name}>
                <A href={item.url}>
                  <span>{item.name}</span>
                </A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer--item">
          <Label fixed>resources</Label>
          <ul className="footer--item__list">
            {Data.resources.map((resource) => (
              <li key={resource.name}>
                <A href={resource.url}>
                  <span>{resource.name}</span>
                </A>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer--item">
          <Label fixed>newsletter</Label>
          {/* 
          <ul className="footer--item__list">
            {Data.resources.map((resource) => (
              <li key={resource.name}>
                <A href={resource.url}>
                  <span>{resource.name}</span>
                </A>
              </li>
            ))}
          </ul>
          */}
        </div>
      </div>
      <div className="layout-grid my-4">
        <div className="footer--links">
          <A href="/">
            <label>Privacy Policy</label>
          </A>
          <A href="/">
            <label>FAQ</label>
          </A>
          <A href="/">
            <label>Terms Of Use</label>
          </A>
        </div>
        <div className="footer--links">
          <A href="/">
            <label>© Hyperbolic 2025</label>
          </A>
        </div>
        <div className="footer--links">
          <A href="/">
            <label>tagline hyperbolic</label>
          </A>
        </div>
      </div>
      <div>
        <div className="footer--copyright">
          <Marquee repeat={2}>
            <span>hyperbolic</span>
          </Marquee>
        </div>
      </div>
    </footer>
  );
}
