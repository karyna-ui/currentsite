"use client";
import { useEffect, useState } from "react";
import { useWindowSize } from "usehooks-ts";
function useBreakpoints(threshold = 800): boolean {
  const { width = 0 } = useWindowSize();
  const [isDesktop, setIsDesktop] = useState(() => width > threshold);

  useEffect(() => {
    setIsDesktop(width > threshold);
  }, [isDesktop, threshold, width]);

  return isDesktop;
}

export default useBreakpoints;
