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

type ArticleHeaderProps = {
  article: Blok;
};

export function ArticleHeader({ article }: ArticleHeaderProps) {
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
            <BtnIcon flip>
              <Arrow />
            </BtnIcon>
            <span className="label-s">Back to Blog</span>
          </A>

          <p className="label-s">Written by {article.author}</p>

          <p className="label-s">{formattedDate}</p>
        </div>

        <StoryblokMedia blok={article.thumbnail[0]} />
      </div>
    </section>
  );
}
