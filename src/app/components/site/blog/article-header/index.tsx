import "./style.scss"

import StoryblokMedia from "@/app/components/globals/storyblok-media"
// import { Link } from 'app/(components)/link'
// import { ChevronSVG } from 'app/(components)/svg/chevron'
// import { MapComponents } from 'libs/storyblok/map'
import { A } from "@/app/components/globals/a-div"
import cn from 'clsx'
import { format } from 'fecha'
import { useMemo } from 'react'
import { Label } from "@/app/components/globals/label"

export function ArticleHeader({ article }) {
  const formattedDate = useMemo(() => {
    if (!article?.date) return
    const d = new Date(article.date)
    return format(d, 'MMM D, YYYY')
  }, [article])

  if (!article) return

  return (
    <section className="article-header layout-grid">
      <div className="inner">
        <Label className="topic">{article.topic}</Label>

        <h1 className="title">{article.title}</h1>
        <h6 className={cn('subtitle', 'blog-body')}>{article.subtitle}</h6>

        <div className="metadata">
          <A className={cn('indexLink', 'desktop-only')} href="/blog">
            {/* <ChevronSVG /> */}
            <span className="label-s">Back to Blog</span>
          </A>

          <p className="label-s">Written by {article.author}</p>

          <p className="label-s">{formattedDate}</p>
        </div>

        <StoryblokMedia blok={article.thumbnail[0]} />
        {/* <MapComponents className="teaser" bloks={article.thumbnail} /> */}
      </div>
    </section>
  )
}
