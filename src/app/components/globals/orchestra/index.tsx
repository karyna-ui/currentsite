"use client";
import { useWindowSize } from "@uidotdev/usehooks";
import { useEffect, useState } from "react";

import "./style.scss";

export function Orchestra() {
  const [visible, setVisible] = useState(false);
  const { width } = useWindowSize();

  const getColumnsCount = () => {
    return (width ?? 0) >= 800 ? 16 : 8;
  };

  // ⌨️ Listen for "G" key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "g") {
        setVisible((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!visible) return null;

  return (
    <div className="fill-f pointer-events-none">
      <div className="layout-grid h-svh">
        {Array.from({ length: getColumnsCount() }).map((_, i) => (
          <div key={i} className="h-full bg-contrast/20"></div>
        ))}
      </div>
    </div>
  );
}
