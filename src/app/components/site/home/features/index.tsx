"use client";
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { IconLink } from "@/app/components/common/icon-link";
import { Marquee } from "@/app/components/globals/marquee";
import Image from "next/image";
import "./style.scss";

const logos = [
  {
    src: "/images/logos/google.png",
    alt: "Google",
  },
  {
    src: "/images/logos/hugging-face.png",
    alt: "Hugging Face",
  },
  {
    src: "/images/logos/vercel.png",
    alt: "Vercel",
  },
  {
    src: "/images/logos/quora.png",
    alt: "Quora",
  },
  {
    src: "/images/logos/coinbase.png",
    alt: "Coinbase",
  },
  {
    src: "/images/logos/openrouter.png",
    alt: "OpenRouter",
  },
  {
    src: "/images/logos/berkeley.png",
    alt: "Berkeley",
  },
  {
    src: "/images/logos/black-forest.png",
    alt: "Black Forest Labs",
  },
];

export function HomeFeatures() {
  return (
    <section className="home-features">
      <div className="home-features__marquee">
        {[...Array(2)].map((_, i) => (
          <Marquee key={i} repeat={4} reverse={i === 1}>
            {logos.map((logo, index) => (
              <span key={index} className="home-features__marquee--item">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={200}
                  height={100}
                  priority
                />
              </span>
            ))}
          </Marquee>
        ))}
      </div>
      <div className="home-features__content">
        <div className="layout-grid">
          <LetterReveal>
            <h2 className="t-h2">
              Hyperbolic is the <span className="hl">infrastructure</span>{" "}
              powering the world&apos;s leading AI projects
            </h2>
          </LetterReveal>
        </div>
      </div>
      <div className="home-features__links layout-grid">
        {[...Array(4)].map((_, i) => (
          <IconLink key={i} href="#" />
        ))}
      </div>
    </section>
  );
}

