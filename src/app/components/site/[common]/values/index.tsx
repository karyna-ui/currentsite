"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Parallax } from "@/app/components/common/animations/parallax";
import { Label } from "@/app/components/globals/label";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import { ThemedImage, type ThemedArt } from "@/app/components/common/themed-image";
import "./style.scss";

import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokEditable } from '@storyblok/js';
import { usePathname } from "next/navigation";
// About page layout: the four values as 2×2 thin-outline cards (number
// eyebrow, title, copy), matching the GPUs page capacity cards. Cards in a row
// share a height, so the longer Open Access copy doesn't leave a ragged edge.
function ValuesCards({ title, values }: { title: string; values: Blok[] }) {
  return (
    <div className="values-cards layout-grid">
      <p className="values-cards__title">{title}</p>
      <div className="values-cards__grid">
        {values.map((item, i) => (
          <ContentReveal trigger key={i}>
            <div className="values-cards__card">
              <span className="values-cards__num">{String(i + 1).padStart(2, "0")}</span>
              <p className="values-cards__name">{item.title}</p>
              <p className="values-cards__text">{item.text}</p>
            </div>
          </ContentReveal>
        ))}
      </div>
    </div>
  );
}

// TEMPORARY local artwork for the image + ruled-grid layout ("Why AI teams" on
// the GPUs page, "Why Run Inference" on Inference). This block is shared with
// the About page, so it only applies on these paths; remove an entry once the
// image is replaced on that story in Storyblok.
type PreviewArt = ThemedArt & { dark?: ThemedArt };

const PREVIEW_ART_BY_PATH: Record<string, PreviewArt> = {
  "/marketplace": { src: "/images/gpus/why-ai-teams-helix-hd.png", width: 861, height: 1247 },
  "/inference": {
    src: "/images/inference/why-inference-golden-torus.png",
    width: 617,
    height: 648,
    dark: { src: "/images/inference/why-inference-golden-torus-dark.png", width: 617, height: 648 },
  },
};

export function Values() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const pathname = usePathname();

  const { values } = blok ?? {};
  if (!blok) return null

  const previewArt =
    Object.entries(PREVIEW_ART_BY_PATH).find(([path]) => pathname?.startsWith(path))?.[1] ?? null;

  if (pathname?.startsWith("/about")) {
    return (
      <section className="about-values about-values--cards" {...storyblokEditable(blok)}>
        <ValuesCards title={blok.title} values={values ?? []} />
      </section>
    );
  }

  return (
    <section
      className={previewArt ? "about-values about-values--art" : "about-values"}
      style={
        previewArt
          ? ({ "--values-art-ratio": previewArt.height / previewArt.width } as React.CSSProperties)
          : undefined
      }
      {...storyblokEditable(blok)}
    >
      {previewArt && (
        <div className="about-values__art">
          <ThemedImage
            light={previewArt}
            dark={previewArt.dark}
            sizes="(min-width: 800px) 580px, 100vw"
            // Served as exported: the optimizer's AVIF re-encode softens the
            // hairline strokes.
            unoptimized
          />
        </div>
      )}
      {!previewArt && blok.image?.filename && (
        <Parallax>
          <div className="gl-image--helper">
            <div className="gl-image">
              <Image
                loader={storyblokLoader}
                src={blok.image.filename.replace("https://a", "https://a2")}
                alt="Hero image"
                width={1024}
                height={1024}
              />
            </div>
          </div>
        </Parallax>
      )}

      <div className="about-values__list layout-grid">
        <div className="about-values__list__blok">
          <p className="h2 title">
            <LetterReveal trigger>
              <span>{blok.title}</span>
            </LetterReveal>
          </p>
          <div className="layout-grid-inner">
            {values?.map((item: Blok, i: number) => (
              <ContentReveal trigger key={i}>
                <div className="value-item">
                  <Label contrast>{String(i + 1).padStart(2, "0")}</Label>
                  <p className="t-h3">{item.title}</p>
                  <p className="p-s">
                    <LetterReveal trigger>
                      <span>{item.text}</span>
                    </LetterReveal>
                  </p>
                </div>
              </ContentReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
