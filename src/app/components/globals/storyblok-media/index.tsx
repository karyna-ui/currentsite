import { Blok } from "@/libs/types/const";
import Image from "next/image";
import React from "react";
import { storyblokLoader } from "@/libs/storyblokLoader"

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

  if (hasVideo) {
    return (
      <video
        autoPlay
        muted
        playsInline
        loop
        poster={hasImage ? blok?.image?.filename : undefined}
        style={{ maxWidth: "100%", height: "auto" }}
        className="media"
      >
        <source src={blok?.video?.filename} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  }

  if (hasImage) {
    return (
      <Image
        loader={storyblokLoader}
        src={blok?.image?.filename || ""}
        alt={blok?.image?.alt || ""}
        width={800}
        height={600}
        quality={90}
        priority={priority}
        style={{ width: "100%", height: "auto" }}
        className="media"
      />
    );
  }

  return null;
};

export default StoryblokMedia;
