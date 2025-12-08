"use client";

import { useUTMParams } from "@/hooks/useUTMParams";

export function UTMInitializer() {
  useUTMParams();
  return null;
}
