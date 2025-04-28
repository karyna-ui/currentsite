'use client'

import { Button } from '@/app/components/globals/button'
import cn from 'clsx'
import _uniq from 'lodash/uniq'
import { useMemo, useState } from 'react'
import { ArticleBlock } from '@/app/components/blog/article-block'
import { Dropdown } from '@/app/components/blog/dropdown'
import s from './all-articles.module.scss'

export function AllArticles({ articles }) {
  const PAGE_SIZE = 8
  const [topic, setTopic] = useState('All Topics')
  const [sort, setSort] = useState('Newest')
  const [page, setPage] = useState(1)

  // Get tags from articles
  const topics = useMemo(() => {
    return [
      'All Topics',
      ..._uniq(articles.map((article) => article.content.topic)),
    ].filter(Boolean)
  }, [articles])

  // Filter, sort, paginate
  const filteredArticles = useMemo(() => {
    if (topic === 'All Topics') return articles

    return (
      articles.filter((article) => {
        return topic === 'All Topics' || article.content.topic === topic
      }) || []
    )
  }, [articles, topic])
  const sortedArticles = useMemo(() => {
    const sorted =
      filteredArticles?.sort((a, b) => {
        const aDate = new Date(a.content.date)
        const bDate = new Date(b.content.date)
        const aTime = aDate.getTime()
        const bTime = bDate.getTime()

        return bTime - aTime
      }) || []

    return sort === 'Newest' ? sorted : sorted.slice().reverse()
  }, [filteredArticles, sort])
  const visibleArticles = useMemo(() => {
    return sortedArticles?.slice(0, page * PAGE_SIZE) || []
  }, [sortedArticles, page])

  return (
    <section className={s.allArticles}>
      <div className={s.filterBar}>
        <span className="label-s">Filter</span>

        <Dropdown
          placeholder="Topic"
          options={topics}
          selected={topic}
          onSelect={(selected) => setTopic(selected)}
        />
        <Dropdown
          placeholder="Sort"
          options={['Newest', 'Oldest']}
          selected={sort}
          onSelect={(selected) => setSort(selected)}
        />
      </div>

      <div className={cn(s.grid, 'layout-grid-inner')}>
        {visibleArticles.length ? (
          visibleArticles.map((article) => (
            <ArticleBlock blok={article} key={article.uuid} />
          ))
        ) : (
          <h3 className={cn(s.noArticles, 'h6')}>No matching articles</h3>
        )}
      </div>

      {visibleArticles.length < filteredArticles.length && (
        <Button
          className={s.loadButton}
          inverted
          onClick={() => setPage(page + 1)}
          label="Load More"
        />
      )}
    </section>
  )
}
