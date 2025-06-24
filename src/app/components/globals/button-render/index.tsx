"use client";
import { useTracking } from "@/libs/analytics/tracking";
import { Blok, ButtonType } from "@/libs/types/const";
import { Button } from "../button";
import { Link } from "../link";

type ButtonRenderProps = {
  buttons: Blok[] | undefined;
  small?: boolean;
  tiny?: boolean;
};

export default function ButtonRender({
  buttons,
  small,
  tiny,
}: ButtonRenderProps) {
  const { trackCustom } = useTracking();

  const handleClick = (item: Blok) => {
    const ctaText = item.link?.[0]?.text;
    const destinationUrl = item.link?.[0]?.url?.url;

    trackCustom(`cta:click_${ctaText.toLowerCase().replace(/\s+/g, "_")}`, {
      destination_url: destinationUrl,
    });
  };

  return (
    <>
      {buttons?.map((item: Blok, index: number) => {
        const ctaText = item.link?.[0]?.text;
        const destinationUrl = item.link?.[0]?.url?.url;

        if (!ctaText) return null;

        if (item.type === "link") {
          return (
            <Link
              key={index}
              href={destinationUrl || "#"}
              onClick={() => handleClick(item)}
            >
              {ctaText}
            </Link>
          );
        }
        return (
          <Button
            key={index}
            href={destinationUrl}
            label={ctaText}
            type={ButtonType[item.type as keyof typeof ButtonType]}
            small={small}
            tiny={tiny}
            callback={() => handleClick(item)}
          />
        );
      })}
    </>
  );
}
