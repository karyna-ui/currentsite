import { ButtonHTMLAttributes } from "react";
import "./style.scss";
interface BtnIconProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  flip?: boolean;
  children?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export function BtnIcon({ children, flip, disabled, className, ...props }: BtnIconProps) {
  return (
    <button
      className={`btn-icon ${className} ${flip ? "flip" : ""} ${disabled ? "disabled" : ""}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
