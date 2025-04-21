import { ButtonType } from "@/libs/types/const";
import "./style.scss";

type ButtonProps = {
  label: string;
  type?: ButtonType;
};

export function Button({ label, type = ButtonType.PRIMARY }: ButtonProps) {
  return (
    <button className={`button ${type}`}>
      <div className="pin fill-a">
        <div />
        <div />
        <div />
        <div />
      </div>
      <span>{label}</span>
    </button>
  );
}
