"use client";
import { TitleBlok } from "@/app/components/common/title-blok";
import ButtonRender from "@/app/components/globals/button-render";
import { Label } from "@/app/components/globals/label";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import "./style.scss";

type Cell = { value: string };

// "How it Works": heading, then the setup steps as numbered ruled columns
// beside the starting-price table, CTA and pricing note. Shows the first tab
// (the tab switcher isn't used in this design).
export default function TabList() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;

  if (!blok) return null;

  const tab: Blok | undefined = blok.tabs?.[0];
  if (!tab) return null;

  const head: Cell[] = tab.table?.thead ?? [];
  const rows: Cell[][] = (tab.table?.tbody ?? []).map((row: Blok) => row.body as Cell[]);
  const isEmpty = (v?: string) => !v?.trim() || v.trim().toUpperCase() === "N/A";

  return (
    <section className="marketplace-ds" {...storyblokEditable(blok)}>
      <div className="layout-grid">
        <div className="marketplace-ds__head">
          <TitleBlok eyebrow={tab.eyebrow} title={tab.title} text={tab.text} />
        </div>

        {tab.stats?.length > 0 && (
          <ol className="marketplace-ds__steps">
            {tab.stats.map((item: Blok, i: number) => (
              <li className="marketplace-ds__step" key={i}>
                <Label readonly>{String(i + 1).padStart(2, "0")}</Label>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        )}

        <div className="marketplace-ds__pricing">
          <table className="marketplace-ds__table">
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
                    ) : isEmpty(cell.value) ? (
                      <td key={c} className="is-empty">
                        <span aria-hidden>—</span>
                        <span className="sr-only">Not available</span>
                      </td>
                    ) : (
                      <td key={c} className="is-value">
                        {cell.value}
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {(tab.button?.length > 0 || tab.disclaimer) && (
            <div className="marketplace-ds__actions">
              {tab.button?.length > 0 && <ButtonRender buttons={tab.button} small />}
              {tab.disclaimer && <p className="marketplace-ds__note">{tab.disclaimer}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
