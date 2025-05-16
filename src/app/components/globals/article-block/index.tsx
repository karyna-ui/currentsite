"use client";
import { A } from "@/app/components/globals/a-div";
import { Blok } from "@/libs/types/const";
import cn from "clsx";
import { format } from "fecha";
import { useMemo } from "react";
import StoryblokMedia from "../storyblok-media";
import "./style.scss";

type ArticleBlockProps = {
  blok: Blok;
  size?: number;
};

export default function ArticleBlock({ blok, size = 0 }: ArticleBlockProps) {
  const article = blok.content;
  // console.log(article)

  const formattedDate = useMemo(() => {
    if (!article?.date) return;
    const d = new Date(article.date);
    return format(d, "MMM D, YYYY");
  }, [blok]);

  return (
    <A
      href={`/blog/${blok.slug}`}
      className={cn(
        "articleBlock",
        size === 1 && "sizeOne",
        size === 2 && "sizeTwo"
      )}
    >
      <StoryblokMedia blok={article.thumbnail[0]} />

      <h6 className="h6">{article.title}</h6>

      <p className="p-l">{formattedDate}</p>
    </A>
  );
}
