"use client";

import { LenisOptions } from "lenis";
import { useEffect, useMemo, useState } from "react";
import { detectBrowser } from "../../../../utils/browserDetection";
import { Lenis } from "../lenis";
import { Orchestra } from "../orchestra";
import "./style.scss";

export function Wrapper({
  children,
  lenis: initialLenis = {
    duration: 0,
    smoothWheel: false,
    wheelMultiplier: 1,
    touchMultiplier: 2,
  },
}: {
  children: React.ReactNode;
  lenis?: LenisOptions;
}) {
  const [browser, setBrowser] = useState(() => detectBrowser());

  useEffect(() => {
    const detectedBrowser = detectBrowser();
    setBrowser(detectedBrowser);

    console.log("Wrapper: Browser detection:", detectedBrowser);
    console.log("Wrapper: Smooth wheel enabled:", detectedBrowser.isSafari);
  }, []); // Only run once after mount

  const lenis = useMemo(
    () => ({
      ...initialLenis,
      smoothWheel: browser.isSafari,
    }),
    [initialLenis, browser.isSafari]
  );

  return (
    <>
      {lenis && <Lenis root options={lenis} />}
      <div className="root">
        {children}
        <Orchestra />
      </div>
    </>
  );
}
