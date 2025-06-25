import React from "react";

export const detectBrowser = () => {
  if (typeof window === "undefined") {
    return {
      isChrome: false,
      isSafari: false,
      isFirefox: false,
      isEdge: false,
    };
  }

  const userAgent = navigator.userAgent;
  const vendor = navigator.vendor;

  // More comprehensive Safari detection
  const isSafari =
    vendor === "Apple Computer, Inc." ||
    (/Safari/.test(userAgent) && !/Chrome/.test(userAgent)) ||
    (/Macintosh/.test(userAgent) &&
      /Safari/.test(userAgent) &&
      !/Chrome/.test(userAgent));

  const isChrome =
    /Chrome/.test(userAgent) &&
    !/Edge/.test(userAgent) &&
    vendor !== "Apple Computer, Inc.";
  const isFirefox = /Firefox/.test(userAgent);
  const isEdge = /Edge/.test(userAgent);

  const result = {
    isChrome,
    isSafari,
    isFirefox,
    isEdge,
  };

  return result;
};

export const useBrowserDetection = () => {
  const [browser, setBrowser] = React.useState(() => detectBrowser());

  React.useEffect(() => {
    setBrowser(detectBrowser());
  }, []);

  return browser;
};
