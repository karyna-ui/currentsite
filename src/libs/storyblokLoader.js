"use client"

export const storyblokLoader = ({ src, width, quality = 100 }) => {
  return `${src}/m/${width}x0/filters:quality(${quality})`;
};