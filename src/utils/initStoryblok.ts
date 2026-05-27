import { apiPlugin, storyblokInit } from "@storyblok/react";

let isInitialized = false;

export function initStoryblok() {
  if (!isInitialized) {
    storyblokInit({
      accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
      use: [apiPlugin],
      apiOptions: { region: "us" },
    });
    isInitialized = true;
  }
}
