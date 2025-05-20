"use client";
import { A } from "@/app/components/globals/a-div";
import { Blok } from "@/libs/types/const";
import cn from "clsx";
import { format } from "fecha";
import { useMemo } from "react";
import { ContentReveal } from "../../common/animations/content-reveal";
import StoryblokMedia from "../storyblok-media";
import "./style.scss";

type ArticleBlockProps = {
  blok: Blok;
  size?: number;
  priority?: boolean;
};

export default function ArticleBlock({
  blok,
  size = 0,
  priority = false,
}: ArticleBlockProps) {
  const article = blok.content;
  // console.log(article)

  const formattedDate = useMemo(() => {
    if (!article?.date) return;
    const d = new Date(article.date);
    return format(d, "MMM D, YYYY");
  }, [blok]);

  return (
    <ContentReveal trigger>
      <A
        href={`/blog/${blok.slug}`}
        className={cn(
          "articleBlock",
          size === 1 && "sizeOne",
          size === 2 && "sizeTwo"
        )}
      >
        <div className="articleBlock__media">
          <StoryblokMedia blok={article.thumbnail[0]} priority={priority} />
        </div>

        <div className="articleBlock__content">
          <h6 className="t-h4">{article.title}</h6>
          <p className="p-m">{formattedDate}</p>
        </div>
      </A>
    </ContentReveal>
  );
}
