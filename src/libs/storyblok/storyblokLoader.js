"use client"

export const storyblokLoader = ({ src, width, quality = 85 }) => {
  return `${src}/m/${width}x0/filters:quality(${quality}):format(webp)`;
};