import { useMemo } from "react";
import "./style.scss";

interface VectorGraphicProps {
  svg: string;
}

export function VectorGraphic({ svg }: VectorGraphicProps) {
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

  return <div className="vector-graphic" style={style} />;
}
