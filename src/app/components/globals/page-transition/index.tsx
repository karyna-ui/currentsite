"use client";
import { useLoader } from "@/hooks/useLoader";
import clsx from "clsx";
import { Logo } from "../svg/logo";
import "./style.scss";

export function PageTransition() {
  const { loading } = useLoader();

  return (
    <div role="none" className={clsx("page-transition", { active: loading })}>
      <div className="animate-pulse">
        <Logo />
      </div>
    </div>
  );
}

export default PageTransition;
