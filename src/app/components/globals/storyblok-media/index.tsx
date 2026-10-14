"use client";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

interface StoryblokMediaProps {
  blok: Blok
  priority?: boolean;
}

const StoryblokMedia: React.FC<StoryblokMediaProps> = ({
  blok,
  priority = false,
}) => {
  const hasVideo = !!blok?.video?.filename;
  const hasImage = !!blok?.image?.filename;

  // Videos are multi-MB downloads; don't fetch them until the block is close
  // to the viewport. The poster (a lightweight transformed image) shows first.
  const videoWrapRef = useRef<HTMLVideoElement>(null);
  const [videoNear, setVideoNear] = useState(false);

  useEffect(() => {
    if (!hasVideo || videoNear) return;
    const el = videoWrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVideoNear(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVideoNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "50% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasVideo, videoNear]);

  // A <source> added after mount isn't picked up automatically — reload and
  // (re)start playback once the real source is in place.
  useEffect(() => {
    if (!videoNear) return;
    const el = videoWrapRef.current;
    if (!el) return;
    const start = () => el.play().catch(() => {});
    el.addEventListener("canplay", start, { once: true });
    el.load();
    start();
    return () => el.removeEventListener("canplay", start);
  }, [videoNear]);

  if (hasVideo) {
    const poster = hasImage
      ? `${blok?.image?.filename}/m/1200x0/filters:quality(80)`
      : undefined;

    return (
      <video
        ref={videoWrapRef}
        autoPlay
        muted
        playsInline
        loop
        preload="none"
        poster={poster}
        style={{ maxWidth: "100%", height: "auto" }}
        className="media"
      >
        {videoNear && (
          <source src={blok?.video?.filename} type="video/mp4" />
        )}
        Your browser does not support the video tag.
      </video>
    );
  }

  if (hasImage) {
    // Local files (e.g. /images/blog/...) aren't Storyblok assets, so they
    // can't take the Storyblok image-service URL; let Next optimise them.
    const isLocal = blok?.image?.filename?.startsWith("/");
    return (
      <Image
        loader={isLocal ? undefined : storyblokLoader}
        src={blok?.image?.filename || ""}
        alt={blok?.image?.alt || ""}
        width={800}
        height={600}
        priority={priority}
        style={{ width: "100%", height: "auto" }}
        className="media"
      />
    );
  }

  return null;
};

export default StoryblokMedia;
