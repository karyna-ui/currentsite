import Image from "next/image";

export type ThemedArt = { src: string; width: number; height: number };

type ThemedImageProps = {
  light: ThemedArt;
  // Dark-theme version of the same artwork. Rendered at the light version's
  // size, so switching theme never shifts the layout. Omit to use the light
  // image in both themes.
  dark?: ThemedArt;
  alt?: string;
  sizes?: string;
  unoptimized?: boolean;
  className?: string;
};

// A light/dark artwork pair. Both are rendered and CSS shows the one that
// matches [data-theme] (see .themed-img in globals.scss), so there's no flash
// of the wrong image before the theme is known. The hidden one is
// display: none, so the browser doesn't download it (lazy loading).
export function ThemedImage({ light, dark, alt = "", sizes, unoptimized, className }: ThemedImageProps) {
  const shared = { alt, sizes, unoptimized, width: light.width, height: light.height };

  if (!dark) {
    return <Image {...shared} src={light.src} className={className} />;
  }

  return (
    <>
      <Image {...shared} src={light.src} className={`themed-img--light ${className ?? ""}`.trim()} />
      <Image {...shared} src={dark.src} className={`themed-img--dark ${className ?? ""}`.trim()} />
    </>
  );
}
