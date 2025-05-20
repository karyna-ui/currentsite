"use client";
import { useLoader } from "@/hooks/useLoader";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Logo } from "../svg/logo";
import "./style.scss";

export function PageTransition() {
  const pathname = usePathname();
  const { startLoading, loading } = useLoader();

  useEffect(() => {
    startLoading();
  }, [pathname]);

  return (
    <div role="none" className={clsx("page-transition", { active: loading })}>
      <div className="animate-pulse">
        <Logo />
      </div>
    </div>
  );
}

export default PageTransition;
