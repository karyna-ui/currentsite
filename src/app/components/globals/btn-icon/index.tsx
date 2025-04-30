import { ButtonHTMLAttributes } from "react";
import "./style.scss";
interface BtnIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  flip?: boolean;
  children?: React.ReactNode;
}

export function BtnIcon({ children, flip, ...props }: BtnIconProps) {
  return (
    <button
      className={`btn-icon ${flip ? "flip" : ""}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
