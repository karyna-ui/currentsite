import { Button } from "@/app/components/globals/button";
import { Logo } from "@/app/components/globals/svg/logo";
import { Menu } from "@/app/components/globals/svg/menu";
import { ButtonType } from "@/libs/types/const";
import "./style.scss";

export function Header() {
  return (
    <header className="header">
      <div className="header__gradient" />
      <div className="layout-block">
        <div>
          <Logo />
        </div>
        <div>
          <div className="actions opacity-100">
            <Button label="Schedule a call" type={ButtonType.SECONDARY} small />
            <Button label="Start Building" type={ButtonType.PURPLE} small />
            <Menu />
          </div>
          <nav className="header__nav opacity-0 pointer-events-none">
            <div className="menu">
              <Button label="Homepage" type={ButtonType.GRAY} small href="/" />
              <Button
                label="About"
                type={ButtonType.GRAY}
                small
                href="/about"
              />
              <Button
                label="Docs"
                type={ButtonType.GRAY}
                small
                href="https://studiofreight.com/"
              />
              <Button
                label="Blog"
                type={ButtonType.GRAY}
                small
                href="https://studiofreight.com/"
              />
            </div>
            <div>
              <Button
                label="GPU Marketplace"
                type={ButtonType.GRAY}
                icon="/images/svgs/gpu.svg"
                href="/marketplace"
                small
              />
              <Button
                label="GPU Marketplace"
                type={ButtonType.PURPLE}
                icon="/images/svgs/gpu.svg"
                href="/marketplace"
                small
              />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
