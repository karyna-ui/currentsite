import { useEffect } from "react";
import Tempus from "tempus";

export const useFrame = (callback: () => void, priority: number) => {
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    if (callback) {
      unsubscribe = Tempus.add(callback, { priority });
    }

    return () => {
      unsubscribe?.();
    };
  }, [callback, priority]);
};
