"use client";
import { useLoader } from "@/hooks/useLoader";
import clsx from "clsx";
// import { usePathname } from "next/navigation";
import { Logo } from "../svg/logo";
import "./style.scss";

export function PageTransition() {
  // const pathname = usePathname();
  const { loading } = useLoader();

  /*
  useEffect(() => {
    startLoading();
  }, [pathname]);
  */

  return (
    <div role="none" className={clsx("page-transition", { active: loading })}>
      <div className="animate-pulse">
        <Logo />
      </div>
    </div>
  );
}

export default PageTransition;
