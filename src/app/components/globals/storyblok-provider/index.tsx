"use client";
// import { storyblokInit, apiPlugin } from "@storyblok/react/rsc";

// storyblokInit({
//   accessToken: process.env.STORYBLOK_ACCESS_TOKEN,
//   use: [apiPlugin],
// });

export default function StoryblokProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
