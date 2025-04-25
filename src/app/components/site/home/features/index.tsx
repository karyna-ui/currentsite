"use client";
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
                <Image src={logo.src} alt={logo.alt} width={200} height={100} />
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
