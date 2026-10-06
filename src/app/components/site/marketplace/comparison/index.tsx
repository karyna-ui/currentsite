"use client";
import { ContentReveal } from "@/app/components/common/animations/content-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

type Cell = { value: string };

// Price comparison: heading on the left, then one table across the content
// width. Empty cells show a muted dash. The block's Storyblok `image` isn't
// shown in this design.
// Hidden for now; set to false to show it again (or remove the block from the
// page in Storyblok).
const HIDDEN = true;

export default function Comparison() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  if (!blok || HIDDEN) return null;

  const head: Cell[] = blok.table?.thead ?? [];
  const rows: Cell[][] = (blok.table?.tbody ?? []).map((row: Blok) => row.body as Cell[]);

  return (
    <section className="marketplace-comparison" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <div className="marketplace-comparison__head">
          <TitleBlok eyebrow={blok.eyebrow} title={blok.title} text={blok.text} />
        </div>

        <div className="marketplace-comparison__table-area">
        <ContentReveal trigger>
          <div className="marketplace-comparison__table-wrap">
            <table className="marketplace-comparison__table">
              <thead>
                <tr>
                  {head.map((cell, i) => (
                    <th key={i} scope="col">
                      {cell.value}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th key={c} scope="row">
                          {cell.value}
                        </th>
                      ) : cell.value?.trim() ? (
                        <td key={c} className="is-value">
                          {cell.value}
                        </td>
                      ) : (
                        <td key={c} className="is-empty">
                          <span aria-hidden>—</span>
                          <span className="sr-only">Not available</span>
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentReveal>
        </div>
      </div>
    </section>
  );
}
