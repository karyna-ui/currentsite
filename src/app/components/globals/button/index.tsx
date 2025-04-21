import { ButtonType } from "@/libs/types/const";
import "./style.scss";

type ButtonProps = {
  label: string;
  type?: ButtonType;
};

export function Button({ label, type = ButtonType.CYAN }: ButtonProps) {
  return (
    <button className={`button ${type}`}>
      <div className="pin fill-a" />
      <span>{label}</span>
    </button>
  );
}
