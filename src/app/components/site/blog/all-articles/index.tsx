"use client"
import ArticleBlock from "@/app/components/globals/article-block";
import { Button } from "@/app/components/globals/button";
import ListDropdown from "@/app/components/globals/list-dropdown";
import { Blok, ButtonType } from "@/libs/types/const";
import _uniq from "lodash/uniq";
import { useMemo, useState } from "react";
import "./style.scss";

type AllArticlesProps = {
  articles: Blok[];
};

export default function AllArticles({ articles }: AllArticlesProps) {
  const PAGE_SIZE = 8;
  const [topic, setTopic] = useState("All Topics");
  const [sort, setSort] = useState("Newest");
  const [page, setPage] = useState(1);

  const topics = useMemo(() => {
    return [
      "All Topics",
      ..._uniq(articles.map((article) => article.content.topic)),
    ].filter(Boolean);
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (topic === "All Topics") return articles;

    return (
      articles.filter((article) => {
        return topic === "All Topics" || article.content.topic === topic;
      }) || []
    );
  }, [articles, topic]);

  const sortedArticles = useMemo(() => {
    const sorted =
      filteredArticles?.sort((a, b) => {
        const aDate = new Date(a.content.date);
        const bDate = new Date(b.content.date);
        const aTime = aDate.getTime();
        const bTime = bDate.getTime();

        return bTime - aTime;
      }) || [];

    return sort === "Newest" ? sorted : sorted.slice().reverse();
  }, [filteredArticles, sort]);

  const visibleArticles = useMemo(() => {
    return sortedArticles?.slice(0, page * PAGE_SIZE) || [];
  }, [sortedArticles, page]);

  return (
    <section className="allArticles">
      <div className="filterBar">
        {/* 
        <span className="filter-label">Filter</span>
*/}

        <ListDropdown
          placeholder="Filter"
          options={[]}
          selected={""}
          onSelect={() => {}}
          readonly
        />

        <ListDropdown
          placeholder="Topic"
          options={topics}
          selected={topic}
          onSelect={(selected) => setTopic(selected)}
        />

        <ListDropdown
          placeholder="Sort"
          options={["Newest", "Oldest"]}
          selected={sort}
          onSelect={(selected) => setSort(selected)}
        />

        {/*
        <Dropdown
          placeholder="Topic"
          options={topics}
          selected={topic}
          onSelect={(selected) => setTopic(selected)}
        />
        

        <Dropdown
          placeholder="Sort"
          options={["Newest", "Oldest"]}
          selected={sort}
          onSelect={(selected) => setSort(selected)}
        />
        */}
      </div>

      <div className="grid layout-grid">
        {visibleArticles?.map((item, index) => (
          <ArticleBlock key={index} blok={item} />
        ))}
        {visibleArticles.length < filteredArticles.length && (
          <Button
            type={ButtonType.SECONDARY}
            callback={() => setPage(page + 1)}
            label="Load more"
          />
        )}
      </div>
    </section>
  );
}
