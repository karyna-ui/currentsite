'use client'

import { storyblokEditable } from '@storyblok/js'
import { Eyebrow } from '@/app/components/globals/eyebrow'
import { Link } from '@/app/components/globals/link'
import cn from 'clsx'
import { format } from 'fecha'
import { MapComponents } from '@/libs/storyblok/map'
import { useMemo } from 'react'
import s from './article-header.module.scss'

export function ArticleHeader({ article }) {
  const formattedDate = useMemo(() => {
    if (!article?.date) return
    const d = new Date(article.date)
    return format(d, 'MMM D, YYYY')
  }, [article])

  if (!article) return

  return (
    <div className={s.articleHeader} {...storyblokEditable(article)}>
      <Eyebrow className={s.topic}>{article.topic}</Eyebrow>

      <h1 className={s.title}>{article.title}</h1>
      <h6 className={cn(s.subtitle, 'blog-body')}>{article.subtitle}</h6>

      <div className={s.metadata}>
        <Link className={cn(s.indexLink, 'desktop-only')} href="/blog">
          <span className="label-s">Back to Blog</span>
        </Link>

        <p className="label-s">Written by {article.author}</p>

        <p className="label-s">{formattedDate}</p>
      </div>

      <MapComponents className={s.teaser} bloks={article.thumbnail} />
    </div>
  )
}
