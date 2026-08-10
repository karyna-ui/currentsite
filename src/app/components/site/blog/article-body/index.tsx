'use client'

import cn from 'clsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Blok } from '@/libs/types/const'
import './style.scss'
import StoryblokRichText from '@/app/components/globals/storyblok-richtext'
import Quote from '../quote'
import FullBleedMedia from '../full-media'
import Signup from '../signup'
import FaqItem from '../faq-item'
import { useStoryblokContext } from '@/libs/storyblok/context'
import { extractHeadings, FAQ_ANCHOR_ID, TocEntry } from '@/utils/toc'

const SHARE_TARGETS = [
  {
    name: 'X',
    getUrl: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    getUrl: (url: string) =>
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    getUrl: (url: string) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078V12h3.047V9.356c0-3.007 1.792-4.668 4.533-4.668 1.312 0 2.686.234 2.686.234v2.953H15.83c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.469h-2.796v8.385C19.612 22.954 24 17.99 24 12z" />
      </svg>
    ),
  },
]

const ShareLinks = ({ title }: { title: string }) => {
  const onShare = (getUrl: (url: string, title: string) => string) => {
    const shareUrl = getUrl(window.location.href, title)
    window.open(shareUrl, '_blank', 'noopener,noreferrer,width=600,height=600')
  }

  return (
    <div className="share">
      <p className="sidebar-title">Share</p>
      <div className="share__buttons">
        {SHARE_TARGETS.map((target) => (
          <button
            key={target.name}
            type="button"
            aria-label={`Share on ${target.name}`}
            onClick={() => onShare(target.getUrl)}
          >
            {target.icon}
          </button>
        ))}
      </div>
    </div>
  )
}

const TableOfContents = ({ entries }: { entries: TocEntry[] }) => {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const headings = entries
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null)

    if (!headings.length) return

    let pending: ReturnType<typeof setTimeout> | null = null
    const update = () => {
      pending = null
      // Active section = last heading at or above the reading line under the sticky header.
      const readingLine = 120
      let current: string | null = null
      for (const el of headings) {
        if (el.getBoundingClientRect().top <= readingLine) {
          current = el.id
        } else {
          break
        }
      }
      setActiveId(current ?? headings[0].id)

      // Reading progress: 0 when the article top hits the viewport top,
      // 1 when the article bottom reaches the viewport bottom.
      const articleEl = navRef.current?.closest('.article-body')
      if (articleEl) {
        const rect = articleEl.getBoundingClientRect()
        const scrollable = rect.height - window.innerHeight
        setProgress(scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 1)
      }
    }

    const onScroll = () => {
      if (!pending) pending = setTimeout(update, 50)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (pending) clearTimeout(pending)
    }
  }, [entries])

  if (!entries.length) return null

  return (
    <nav className="toc" aria-label="Table of contents" ref={navRef}>
      <p className="sidebar-title">Table of contents</p>
      <div className="toc__track">
        <span
          className="toc__progress"
          aria-hidden
          style={{ height: `${progress * 100}%` }}
        />
        <ul className="toc__list">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className={cn(
                'toc__item',
                `toc__item--h${entry.level}`,
                activeId === entry.id && 'is-active'
              )}
            >
              <a href={`#${entry.id}`}>{entry.text}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function ArticleBody() {
  const context = useStoryblokContext();
  const article: Blok = context?.blok as Blok;

  const tocEntries = useMemo(() => extractHeadings(article?.body || []), [article])
  const firstFaqIndex = useMemo(
    () => (article?.body || []).findIndex((b: Blok) => b.component === 'faq-items'),
    [article]
  )

  if (!article) return

  return (
    <article
      className={cn('article-body', 'layout-grid')}
    >
      <div className="sidebar">
        <div className="sticky">
          <TableOfContents entries={tocEntries} />
          <ShareLinks title={article.title || ''} />
        </div>
      </div>

      <div className="body">
        {article.body.map((blok: Blok, i: number) => {
          switch(blok.component) {
            case "content-block":
              return <StoryblokRichText blok={blok.content} key={i}/>

            case "quote":
              return <Quote
                key={i}
                blok={blok}
              />

            case "inline-media":
            case "full-bleed-media":
              return <FullBleedMedia blok={blok} key={i}/>

            case "newsletter-signup":
              return <Signup key={i}/>

            case "faq-items":
              // The anchor id goes on the item itself — wrapping it in a div
              // breaks the sibling chain the faq-item list styles rely on.
              return <FaqItem blok={blok} key={i} id={i === firstFaqIndex ? FAQ_ANCHOR_ID : undefined}/>
          }
        })}
      </div>
    </article>
  )
}
