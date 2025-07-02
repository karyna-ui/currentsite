"use client";
import { useTracking } from "@/libs/analytics/useTracking";
import { Blok, ButtonType } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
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
  const { trackEvent } = useTracking();

  const handleClick = (item: Blok) => {
    const ctaText = item.link?.[0]?.text;
    const destinationUrl = resolveLink(item.link?.[0]?.url);

    // Single tracking call now handles both PostHog and GTM
    trackEvent("ctaClick", {
      cta_text: ctaText,
      destination_url: destinationUrl,
      cta_location: item.type === 'link' ? 'text_link' : 'button'
    });
  };

  return (
    <>
      {buttons?.map((item: Blok, index: number) => {
        const ctaText = item.link?.[0]?.text;
        const destinationUrl = resolveLink(item.link?.[0]?.url);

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
