"use client"
import "./style.scss";

import { A } from "@/app/components/globals/a-div";
import { Label } from "@/app/components/globals/label";
import StoryblokMedia from "@/app/components/globals/storyblok-media";
import { Blok } from "@/libs/types/const";
import cn from "clsx";
import { format } from "fecha";
import { useMemo } from "react";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Arrow } from "@/app/components/globals/svg/arrow";
import { useStoryblokContext } from "@/libs/storyblok/context";

export function ArticleHeader() {
  const context = useStoryblokContext();
  const article: Blok = context?.blok as Blok;

  const formattedDate = useMemo(() => {
    if (!article?.date) return;
    const d = new Date(article.date);
    return format(d, "MMM D, YYYY");
  }, [article]);

  if (!article) return;

  return (
    <section className="article-header layout-grid">
      <div className="inner">
        <Label className="topic" contrast>
          {article.topic}
        </Label>
        <h2 className="t-h2">{article.title}</h2>
        <p className={cn("subtitle", "blog-body p-m")}>{article.subtitle}</p>

        <div className="metadata">
          <A className={cn("indexLink", "desktop-only")} href="/blog">
            <BtnIcon>
              <Arrow />
            </BtnIcon>
            <Label>Back to Blog</Label>
          </A>

          <Label>Written by {article.author}</Label>

          <Label>{formattedDate}</Label>
        </div>

        <StoryblokMedia blok={article.thumbnail[0]} />
      </div>
    </section>
  );
}
