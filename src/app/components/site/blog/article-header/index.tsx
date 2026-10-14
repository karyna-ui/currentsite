"use client";
import "./style.scss";

import { A } from "@/app/components/globals/a-div";
import { BtnIcon } from "@/app/components/globals/btn-icon";
import { Label } from "@/app/components/globals/label";
import StoryblokMedia from "@/app/components/globals/storyblok-media";
import { Arrow } from "@/app/components/globals/svg/arrow";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { blogThumbnail } from "@/utils/blogThumbnailOverrides";
import cn from "clsx";
import { format } from "fecha";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

export function ArticleHeader() {
  const pathname = usePathname();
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
        <h1 className="t-h1">{article.title}</h1>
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

        <StoryblokMedia
          blok={blogThumbnail(pathname?.split("/").pop(), article.thumbnail[0]) as Blok}
        />
      </div>
    </section>
  );
}
