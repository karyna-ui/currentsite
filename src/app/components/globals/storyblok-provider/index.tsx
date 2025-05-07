"use client";
import { apiPlugin, storyblokInit } from "@storyblok/react";

console.log(process.env.NEXT_PUBLIC_STORYBLOK_KEY);
storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: "us",
  },
});

export default function StoryblokProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

