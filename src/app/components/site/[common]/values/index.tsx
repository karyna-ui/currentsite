"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { Parallax } from "@/app/components/common/animations/parallax";
import { Label } from "@/app/components/globals/label";
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import { Blok } from "@/libs/types/const";
import Image from "next/image";
import "./style.scss";

import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokEditable } from '@storyblok/js';
import { usePathname } from "next/navigation";

// TEMPORARY local preview of the new GPUs-page artwork. This block is shared
// with the About page, so the override only applies on /marketplace; remove it
// once the image is replaced on the marketplace story in Storyblok.
const MARKETPLACE_PREVIEW_ART = { src: "/images/gpus/why-ai-teams-helix.png", width: 431, height: 624 };

export function Values() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const pathname = usePathname();

  const { values } = blok ?? {};
  if (!blok) return null

  const previewArt = pathname?.startsWith("/marketplace") ? MARKETPLACE_PREVIEW_ART : null;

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
          <Image
            src={previewArt.src}
            alt=""
            width={previewArt.width}
            height={previewArt.height}
            sizes="(min-width: 800px) 580px, 100vw"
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
