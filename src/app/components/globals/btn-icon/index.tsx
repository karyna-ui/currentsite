import { ButtonHTMLAttributes } from "react";
import "./style.scss";
interface BtnIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  flip?: boolean;
  children?: React.ReactNode;
  disabled?: boolean;
}

export function BtnIcon({ children, flip, disabled, ...props }: BtnIconProps) {
  return (
    <button
      className={`btn-icon ${flip ? "flip" : ""} ${disabled ? "disabled" : ""}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
