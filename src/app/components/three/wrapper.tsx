"use client";

import dynamic from "next/dynamic";

const Three = dynamic(() => import("./index").then((mod) => mod.Three), {
  ssr: false,
});

export function ThreeWrapper() {
  return <Three />;
}
