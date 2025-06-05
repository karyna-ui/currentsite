export const getOptimizedImage = (url: string, width = 1200, quality = 90) =>
  `${url}/m/${width}x0/filters:quality(${quality}):format(webp)`