import clsx from "clsx";
import { useMemo } from "react";
import "./style.scss";

interface VectorGraphicProps {
  svg: string;
  className?: string;
}

export function VectorGraphic({ svg, className }: VectorGraphicProps) {
  const source = useMemo(() => {
    return svg.replace("https://a", "https://a2");
  }, [svg]);

  const style = useMemo(
    () => ({
      maskImage: source ? `url(${source})` : undefined,
    }),
    [source]
  );

  if (!svg || !source) {
    return null;
  }

  return <span className={clsx("vector-graphic", className)} style={style} />;
}
