import localFont from "next/font/local";

export const geist = localFont({
  src: [
    { path: "./src/Geist-Regular.woff2", weight: "400" },
    { path: "./src/Geist-Medium.woff2", weight: "500" },
    { path: "./src/Geist-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-geist",
});

export const mono = localFont({
  src: [{ path: "./src/GeistMono-Regular.woff2", weight: "400" }],
  variable: "--font-mono",
});

export const kh = localFont({
  src: [
    { path: "./src/KHInterference-Regular.woff2", weight: "400" },
    { path: "./src/KHInterference-Bold.woff2", weight: "700" },
  ],
  variable: "--font-kh",
});

