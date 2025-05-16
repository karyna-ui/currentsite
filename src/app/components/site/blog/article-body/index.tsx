'use client'

import { A } from '@/app/components/globals/a-div'
import cn from 'clsx'
import { useEffect, useMemo, useState } from 'react'
// import { Recirc } from '../recirc'
import { Blok } from '@/libs/types/const'
import './style.scss'
import StoryblokRichText from '@/app/components/globals/storyblok-richtext'

const ShareButton = () => {
  const [copied, setCopied] = useState(false)

  const onShareClick = () => {
    const url = window?.location.href
    navigator?.clipboard.writeText(url)
    setCopied(true)
    reset()
  }
  const reset = async () => {
    await new Promise((res) => setTimeout(res, 2000))
    setCopied(false)
  }
  useEffect(() => {
    if (copied) {
      reset()
    }
  }, [copied])

  return <button onClick={onShareClick}>{copied ? 'Copied' : 'Share'}</button>
}

type ArticleBodyProps = {
  article: Blok
  recircData?: Blok[]
}

export function ArticleBody({ article, recircData }: ArticleBodyProps) {
  const socialLinks = useMemo(() => {
    return article.social_links?.content?.social_links || []
  }, [article])

  if (!article) return

  console.log(article.body)

  return (
    <>
      <article
        className={cn('article-body', 'layout-grid')}
      >
        <div className="socialLinks">
          <div className="sticky">
            {socialLinks.map((link: Blok) => (
              <A key={link._uid}>{link.text}</A>
            ))}
            <ShareButton />
          </div>
        </div>

        <div className="body">
          {article.body.map((blok: Blok, i: number) => {
            switch(blok.component) {
              case "content-block":
                return <StoryblokRichText blok={blok.content} key={i}/>
            }
          })}
        </div>
      </article>

      {/* <Recirc items={recircData} /> */}
    </>
  )
}
