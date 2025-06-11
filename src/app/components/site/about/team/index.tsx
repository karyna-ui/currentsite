"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import Squares from "@/app/components/common/utils/squares";
import { GLBackground } from "@/app/components/three/background";

import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { A } from "@/app/components/globals/a-div";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Link } from "@/app/components/globals/link";
import { VectorGraphic } from "@/app/components/globals/vector-graphic";
import { GLImage } from "@/app/components/three/image";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import { useRef, useState } from "react";
import "./style.scss";

export function Team() {
  const teamsRef = useRef<HTMLDivElement[]>([]);
  const [bioActive, setBioActive] = useState<null | number>(null);

  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null

  // useEffect(() => {
  //   // gsap.set(teamsRef.current, { opacity: 0 });
  //   /*
  //   teamsRef.current.forEach((member, _index) => {
  //     gsap.to(member, {
  //       opacity: 1,
  //       duration: 1,
  //       ease: "power2.in",
  //       delay: _index * 0.05,
  //       scrollTrigger: {
  //         trigger: member,
  //         start: `top 90%`,
  //       },
  //     });
  //   });
  //   */
  // }, []);

  function insertPlaceholders(items: any[]): any[] {
    const result = [...items];
    const ROW_SIZE = 5;

    const insertionPattern = [
      [2], // Row 1
      [0, 2], // Row 2
      [0], // Row 3
      [4], // Row 4
    ];

    let row = 0;
    let offset = 0;

    while (true) {
      const patternForRow = insertionPattern[row % insertionPattern.length];
      const rowStartIndex = row * ROW_SIZE + offset;

      let insertsThisRow = 0;

      for (let i = 0; i < patternForRow.length; i++) {
        const relativeInsertIndex = patternForRow[i];
        const absoluteIndex =
          rowStartIndex + relativeInsertIndex + insertsThisRow;

        if (absoluteIndex > result.length) return result;

        result.splice(absoluteIndex, 0, null);
        offset++;
        insertsThisRow++;
      }

      row++;
    }
  }

  const team = insertPlaceholders(blok.team_members);

  return (
    <section className="about-team" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <Squares top />
        <div className="about-team__title">
          <p className="t-h3">
            <LetterReveal>
              <span>{blok.title}</span>
            </LetterReveal>
          </p>
          <p className="p-n">
            <LetterReveal>
              <span>{blok.text}</span>
            </LetterReveal>
          </p>
        </div>
      </div>
      <div className="about-team__members">
        {team.map((item: Blok, index: number) => {
          if (item === null) {
            return (
              <div className="member-item empty" key={index}>
                <GLBackground full scale={2} />
              </div>
            );
          }
          return (
            <div
              ref={(el) => {
                if (el) teamsRef.current.push(el);
              }}
              className="member-item"
              key={index}
            >
              <div className="member-item__image">
                <div className={`bio ${bioActive === index && "active"}`}>
                  <p>{item.bio}</p>
                </div>
                <div>
                  <GLImage
                    options={{
                      texture: item.image.filename.replace(
                        "https://a",
                        "https://a2"
                      ),
                      heatMap: item.heat_map.filename.replace(
                        "https://a",
                        "https://a2"
                      ),
                      contain: false,
                      dynamic: true,
                      radius: 0.75,
                      hover: true,
                    }}
                  />
                </div>
              </div>
              <div className="member-item__content">
                <p className="p-m">
                  <LetterReveal trigger>
                    <span>{item.name}</span>
                  </LetterReveal>
                </p>
                <p className="p-s color-gray">
                  <LetterReveal trigger>
                    <span>{item.title}</span>
                  </LetterReveal>
                </p>
                <div className="member-item__content__actions">
                  {item.linkedin?.url && (
                    <ContentReveal trigger delay={0.1}>
                      <A href={item.linkedin.url}>
                        <BtnIcon>
                          <VectorGraphic svg="/images/svgs/social/in.svg" />
                        </BtnIcon>
                      </A>
                    </ContentReveal>
                  )}
                  {item.x_twitter?.url && (
                    <ContentReveal trigger delay={0.2}>
                      <A href={item.x_twitter.url}>
                        <BtnIcon>
                          <VectorGraphic svg="/images/svgs/social/x.svg" />
                        </BtnIcon>
                      </A>
                    </ContentReveal>
                  )}
                  {item.bio && (
                    <ContentReveal trigger delay={0.3}>
                      <Link
                        onClick={() =>
                          setBioActive(bioActive === index ? null : index)
                        }
                      >
                        Read Bio
                      </Link>
                    </ContentReveal>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
