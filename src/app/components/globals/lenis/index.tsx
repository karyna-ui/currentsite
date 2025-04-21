"use client";

import { LenisOptions } from "lenis";
import "lenis/dist/lenis.css";
import { ReactLenis } from "lenis/react";

export function Lenis({
  root = true,
  options,
}: {
  root: boolean;
  options: LenisOptions;
}) {
  return (
    <ReactLenis
      root={root}
      options={{
        ...options,
      }}
    />
  );
}
