"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { HomeTierCards } from "@/app/components/site/home/tier-cards";
import { Marquee } from "@/app/components/globals/marquee";
import StoryblokRichText from "@/app/components/globals/storyblok-richtext";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { storyblokLoader } from "@/libs/storyblok/storyblokLoader";
import type { Blok } from "@/libs/types/const";
import { StoryblokAsset } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import Image from "next/image";
import "./style.scss";

function splitInHalf<T>(arr: T[]): [T[], T[]] {
  const mid = Math.ceil(arr.length / 2);
  return [arr.slice(0, mid), arr.slice(mid)];
}

// Interim measure: only these logos from the Storyblok `logos` list render,
// in exactly this display order (first 9 = top row, last 9 = bottom row —
// headline names hold the center slots, CMU sits at a row edge). Once the CMS
// list is trimmed and reordered to match, delete this and render the list
// as-is.
//
// Entries are filename *stems* — no extension. Assets get re-uploaded in the
// CMS under a different format (a .png swapped for an .svg), and matching on
// the full filename made that silently drop the logo from the wall rather
// than fail loudly. Stems survive a format change.
const LOGO_ORDER = [
  // Top row: OpenRouter, Berkeley, Pika, HeyGen, Modal, Daytona, Bespoke,
  // Stanford, CMU.
  "logo-box-1",
  "logo-box",
  "pika",
  "heygen-logo",
  "new-modal-logo",
  "daytona",
  "bespoke-logo",
  "logo-box-3",
  "cmu-1",
  // Bottom row: Yale, Voio, Terray, Chai Discovery, RadixArk, Parasail,
  // Prism ML, LMSYS, MIT.
  "yale-logo-1",
  // The Voio asset has existed under both names in Storyblok (it was
  // re-uploaded at some point) — accept either so a CMS-side swap doesn't
  // silently drop the logo.
  "voio",
  "voio-logo",
  "terray-therapeutics-logo-2",
  "chai-logo",
  "radixark-logo",
  "parasail-logo",
  "prism-ml",
  "logo-box-13",
  "mit-logo",
];

export function Features() {

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null

  // Strip the directory and the extension, so `.../f/123/x/prism-ml.svg` and
  // `.../prism-ml.png` both match the `prism-ml` entry above.
  const logoStem = (logo: StoryblokAsset) =>
    (logo.filename.split("/").pop() ?? "").replace(/\.[^.]+$/, "").toLowerCase();
  const logos = ((blok.logos ?? []) as StoryblokAsset[])
    .filter((logo) => LOGO_ORDER.includes(logoStem(logo)))
    .sort((a, b) => LOGO_ORDER.indexOf(logoStem(a)) - LOGO_ORDER.indexOf(logoStem(b)));
  const [topLogos, bottomLogos] = splitInHalf(logos);

  return (
    <section className="home-features" {...storyblokEditable(blok)}>
      <div className="home-features__background" />
      {logos.length > 0 && (
        <div className="home-features__logos">
          {/* Interim fallback copy: move to a `logos_label` text field on the
              home-features block in Storyblok, then drop the literal here. */}
          <p className="home-features__logos--label">
            {blok?.logos_label ?? "Trusted by leading AI teams"}
          </p>
          {/* Mobile: the original auto-scrolling marquee. Desktop: static
              rows. Both render; CSS shows one per breakpoint. */}
          <div className="home-features__logos--marquee">
            {[topLogos, bottomLogos].map((row, rowIndex) => (
              <Marquee key={rowIndex} repeat={4} reverse={rowIndex === 1}>
                {(row as StoryblokAsset[])?.map((logo, index) => (
                  <span key={index} className="home-features__logos--item">
                    <Image
                      loader={storyblokLoader}
                      src={logo.filename}
                      alt={logo.alt ?? "logo"}
                      width={200}
                      height={100}
                      priority
                    />
                  </span>
                ))}
              </Marquee>
            ))}
          </div>
          <div className="home-features__logos--panel">
            {[topLogos, bottomLogos].map((row, rowIndex) => (
              <div key={rowIndex} className="home-features__logos--row">
                {(row as StoryblokAsset[])?.map((logo, index) => (
                  <span key={index} className="home-features__logos--item">
                    <Image
                      loader={storyblokLoader}
                      src={logo.filename}
                      alt={logo.alt ?? "logo"}
                      width={200}
                      height={100}
                      priority
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="home-features__content">
        <div className="layout-grid">
          <LetterReveal trigger>
            <div>{blok?.text && <StoryblokRichText blok={blok.text} />}</div>
          </LetterReveal>
        </div>
      </div>
      <div className="home-features__links">
        <HomeTierCards tiers={blok.tiers} />
      </div>
    </section>
  );
}
