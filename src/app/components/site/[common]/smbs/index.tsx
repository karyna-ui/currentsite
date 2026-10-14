"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import { useStoryblokContext } from '@/libs/storyblok/context';
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from '@storyblok/js';
import { useEffect, useRef } from "react";
import "./style.scss";

// Inference page "Custom Model Hosting": the pitch (eyebrow, title, copy,
// button) on the left; the features on the right as ruled rows strung on a
// thin purple line, like the axis in the crown hero. The line is driven by
// scroll: as the list passes through the screen a glowing pulse travels down
// it with a solid fill behind, and each row's marker lights once the pulse
// reaches it (and unlights on the way back up).
export default function SMBs() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const listRef = useRef<HTMLDivElement>(null);
  const hasBlok = Boolean(blok);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = list.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the list's top reaches 75% down the screen, 1 when its bottom
      // reaches 40%: the pulse sweeps the list while it's comfortably in view.
      const start = vh * 0.75;
      const end = vh * 0.4;
      const span = rect.height + (start - end);
      const p = Math.min(1, Math.max(0, (start - rect.top) / span));
      list.style.setProperty("--smbs-p", p.toFixed(4));

      // Light every marker the pulse has reached.
      const y = p * rect.height;
      list.querySelectorAll<HTMLElement>(".smbs__row").forEach((row) => {
        const centre = row.offsetTop + row.offsetHeight / 2;
        row.classList.toggle("is-lit", y >= centre);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [hasBlok]);

  if (!blok) return null

  const items: Blok[] = blok.items ?? [];

  return (
    <section className="smbs" id="smbs" {...storyblokEditable(blok)}>
      <div className="smbs__layout layout-grid">
        <div className="smbs__frame">
          <div className="smbs__pitch">
            <TitleBlok
              eyebrow={blok.eyebrow}
              title={blok.title}
              text={blok.text}
              buttons={blok.buttons}
            />
          </div>
          <div ref={listRef} className="smbs__list">
            <span className="smbs__track" aria-hidden />
            <span className="smbs__fill" aria-hidden />
            <span className="smbs__pulse" aria-hidden />
            <ul className="smbs__rows">
              {items.map((item: Blok, i: number) => (
                <li className="smbs__row" key={item._uid ?? i}>
                  <span className="smbs__node" aria-hidden />
                  <p className="smbs__text">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
