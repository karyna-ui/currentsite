"use client";
import { useLenis } from "@/libs/lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export const LoaderContext = createContext<{
  loading: boolean;

  startLoading: () => void;
  stopLoading: () => void;
  resetLoading: () => void;
}>({
  loading: true,
  startLoading: () => {},
  stopLoading: () => {},
  resetLoading: () => {},
});

export const LoaderProvider = ({
  children,
  initialState = true,
  delay = 1000,
}: {
  children: React.ReactNode;
  initialState?: boolean;
  delay?: number;
}) => {
  const lenis = useLenis();
  const [loading, setLoading] = useState(initialState);
  const pathname = usePathname();

  const startLoading = useCallback(() => setLoading(true), []);
  const stopLoading = useCallback(() => {
    if (delay > 0) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [delay]);

  const resetLoading = useCallback(() => {
    setLoading(initialState);
  }, [initialState]);

  useEffect(() => {
    startLoading();
  }, [pathname]);

  useEffect(() => {
    if (lenis) {
      lenis[loading ? "stop" : "start"]();
    }
  }, [loading, lenis]);

  return (
    <LoaderContext.Provider
      value={{
        loading,
        startLoading,
        stopLoading,
        resetLoading,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
};

export const useLoader = () => useContext(LoaderContext);
