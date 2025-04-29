'use client'

import { storyblokEditable } from '@storyblok/js'
import { Link } from '@/app/components/globals/link'
import cn from 'clsx'
import { format } from 'fecha'
import { MapComponents } from '@/libs/storyblok/map'
import { useMemo } from 'react'
import s from './article-block.module.scss'

/**
 * SIZES:
 * 0 (Default): Small thumbnail, vertical stack
 * 1: Small thumbnail, side-by-side
 * 2: Big thumbnail, vertical stack
 */
export function ArticleBlock({ blok, size = 0, className }) {
  const article = blok.content

  const formattedDate = useMemo(() => {
    if (!article?.date) return
    const d = new Date(article.date)
    return format(d, 'MMM D, YYYY')
  }, [blok])

  if (!article) return

  return (
    <Link
      href={`/blog/${blok.slug}`}
      className={cn(
        s.articleBlock,
        size === 1 && s.sizeOne,
        size === 2 && s.sizeTwo,
        className,
      )}
      {...storyblokEditable(article)}
    >
      <MapComponents
        className={s.thumbnail}
        bloks={article.thumbnail}
        desktopSize={size === 2 ? '50vw' : '25vw'}
      />

      <h6 className="h6">{article.title}</h6>

      <p className="p-l">{formattedDate}</p>
    </Link>
  )
}
