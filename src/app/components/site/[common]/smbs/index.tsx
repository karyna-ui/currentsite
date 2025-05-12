"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import Squares from "@/app/components/common/utils/squares";
import Image from "next/image";
import "./style.scss";

export default function SMBs() {
  return (
    <section className="smbs">
      <div className="layout-block">
        <Squares top />
        <TitleBlok
          centered
          eyebrow="Custom Model"
          title={{
            content: [{ type: "text", text: "Solutions for SMBs" }],
          }}
          text="Running 24/7 inference or hitting 100K+ tokens/min? Hyperbolic’s Dedicated Hosting gives you guaranteed performance, full control, and simple pricing."
        />
      </div>
      <div className="smbs__wrapper layout-grid border-gray">
        {Array.from({ length: 4 }).map((_, index) => (
          <ContentReveal trigger key={index} stagger={index * 0.5}>
            <div className="border-gray">
              <div className="media">
                <Image
                  src="/images/placeholders/team.webp"
                  alt="SMB"
                  width={96}
                  height={96}
                />
              </div>
              <p className="p-m">
                Supports VLMs, LLMs, image/audio/video gen, quantization,
                batching, and speculative decoding
              </p>
            </div>
          </ContentReveal>
        ))}
      </div>
    </section>
  );
}
