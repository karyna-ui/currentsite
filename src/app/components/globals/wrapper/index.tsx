import { LenisOptions } from "lenis";
import { Lenis } from "../lenis";
import { Orchestra } from "../orchestra";
import "./style.scss";

export function Wrapper({
  children,
  lenis = {
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  },
}: {
  children: React.ReactNode;
  lenis?: LenisOptions;
}) {
  // const isDev = process.env.NODE_ENV === "development";

  return (
    <>
      {lenis && <Lenis root options={lenis} />}
      <div className="root">
        {children}
        <Orchestra />
      </div>
    </>
  );
}
