import "./style.scss";

import { A } from "@/app/components/globals/a-div";
import { Label } from "@/app/components/globals/label";
import StoryblokMedia from "@/app/components/globals/storyblok-media";
import { Blok } from "@/libs/types/const";
import cn from "clsx";
import { format } from "fecha";
import { useMemo } from "react";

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
        <Label className="topic">{article.topic}</Label>

        <h1 className="title">{article.title}</h1>
        <h6 className={cn("subtitle", "blog-body")}>{article.subtitle}</h6>

        <div className="metadata">
          <A className={cn("indexLink", "desktop-only")} href="/blog">
            {/* <ChevronSVG /> */}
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
