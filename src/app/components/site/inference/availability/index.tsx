"use client";
import { IconLink } from "@/app/components/common/icon-link";
import { TitleBlok } from "@/app/components/common/title-blok";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

// Hidden from the Inference page (per request). Set to false to show it again.
const HIDDEN = true;

export default function InferenceAvailability() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  if (!blok || HIDDEN) return null;

  return (
    <section
      className="inference-availability layout-grid"
      {...storyblokEditable(blok)}
    >
      <div className="inference-availability__wrapper layout-grid-inner">
        <TitleBlok
          eyebrow={blok.eyebrow}
          title={blok.title}
          buttons={blok.buttons}
          available
        />
        <div className="logo-grid">
          <div>
            <div
              className="logo-grid--item border-gray"
              style={{
                aspectRatio: "16/9",
              }}
            />
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/.5",
              }}
            >
              <img src={blok.logos[0]?.filename} />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "16/9",
              }}
            >
              <img src={blok.logos[1]?.filename} />
            </div>
          </div>
          <div>
            <div
              className="logo-grid--item border-gray"
              style={{
                aspectRatio: "16/9",
              }}
            />
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "1/1",
              }}
            >
              <img src={blok.logos[2]?.filename} />
            </div>
            <div
              className="logo-grid--item bg-gray"
              style={{
                aspectRatio: "3/2",
              }}
            >
              <img src={blok.logos[3]?.filename} />
            </div>
          </div>
        </div>
        <div className="inference-availability__links">
          {blok.stats?.map((item: Blok, i: number) => (
            <IconLink blok={item} key={item._uid} delay={i * 1} simple />
          ))}
        </div>
      </div>
    </section>
  );
}
