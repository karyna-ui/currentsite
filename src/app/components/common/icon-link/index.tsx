"use client";
import { A } from "@/app/components/globals/a-div";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { ThemeContext } from "@/hooks/ThemeProvider";
import { Blok } from "@/libs/types/const";
import { resolveLink } from "@/utils/resolveLink";
import clsx from "clsx";
import { useContext, useState } from "react";
import { ContentReveal } from "../animations/content-reveal";
import { ScrambleText } from "../animations/scramble-text";
import "./style.scss";

interface IconLinkProps {
  blok: Blok;
  delay?: number;
  simple?: boolean;
  big?: boolean;
}

export function IconLink({ blok, delay, simple, big }: IconLinkProps) {
  const { theme } = useContext(ThemeContext);
  const [isHover, setIsHover] = useState(false);
  const link = blok.link[0];

  return (
    <>
      {!simple ? (
        <ContentReveal trigger delay={delay}>
          <A className="icon-link" href={resolveLink(link.url)}>
            <div
              className={`icon-link__icon ${
                isHover && "icon-link__icon--hover"
              } ${
                theme === "dark"
                  ? "bg-fill-dark-5 border-dark-15"
                  : "bg-lightgray border-light-15"
              }`}
            >
              <VectorGraphic svg={blok.icon.filename} />
            </div>
            <div
              className="icon-link__text"
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
            >
              <p className="p-m hl" key={isHover ? "1" : "0"}>
                <ScrambleText
                  speed={1}
                  revealDelay={0.02}
                  tweenLength={true}
                  symbols={link.text}
                >
                  <span>{link.text}</span>
                </ScrambleText>
              </p>
              <p className="p-s">{blok.text}</p>
            </div>
          </A>
        </ContentReveal>
      ) : (
        <ContentReveal trigger delay={delay}>
          <div className="icon-link icon-link--simple">
            <div
              className={`icon-link__icon ${
                theme === "dark"
                  ? "bg-fill-dark-5 border-dark-15"
                  : "bg-lightgray border-light-15"
              }`}
            >
              <VectorGraphic svg={blok.icon.filename} />
            </div>
            <div className="icon-link__text">
              <p className={clsx("hl", big ? "t-h3" : "p-m")}>{link.text}</p>
              <p className="p-s">{blok.text}</p>
            </div>
          </div>
        </ContentReveal>
      )}
    </>
  );
}
