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
          <div className="actions">
            <Button label="Label" type={ButtonType.PRIMARY} small />
            <Menu />
          </div>
        </div>
      </div>
    </header>
  );
}
