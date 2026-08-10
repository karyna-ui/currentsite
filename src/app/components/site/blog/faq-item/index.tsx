'use client'

import { Blok } from '@/libs/types/const'
import { storyblokEditable } from '@storyblok/js'
import cn from 'clsx'
import { useState } from 'react'
import './style.scss'

type FaqItemProps = {
  blok: Blok
  id?: string
}

export default function FaqItem({ blok, id }: FaqItemProps) {
  const [isOpen, setOpen] = useState(false)

  if (!blok?.question) return null

  const paragraphs: string[] = (blok.answer || '')
    .split(/\n+/)
    .map((para: string) => para.trim())
    .filter(Boolean)

  return (
    <div
      id={id}
      className={cn('faq-item', isOpen && 'is-open')}
      {...storyblokEditable(blok)}
    >
      <button
        className="faq-item__question"
        onClick={() => setOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${blok._uid}`}
      >
        <span className="faq-item__question-text">{blok.question}</span>
        <span className="faq-item__icon" aria-hidden>
          <span className="faq-item__icon-bar faq-item__icon-bar--h" />
          <span className="faq-item__icon-bar faq-item__icon-bar--v" />
        </span>
      </button>

      <div className="faq-item__answer" id={`faq-answer-${blok._uid}`}>
        <div className="faq-item__answer-content">
          {paragraphs.map((para, i) => (
            <p className="p-n" key={i}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
