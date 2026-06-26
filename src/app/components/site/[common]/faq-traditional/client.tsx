"use client";

import { LetterReveal } from "@/app/components/common/animations/letter-reveal";
import { TitleBlok } from "@/app/components/common/title-blok";
import { useStoryblokContext } from "@/libs/storyblok/context";
import { Blok } from "@/libs/types/const";
import { storyblokEditable } from "@storyblok/js";
import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
  _uid: string;
}

export function FaqTraditionalClient() {
  const context = useStoryblokContext();
  const blok: Blok = context?.blok as Blok;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!blok) return null;

  const faqItems: FaqItem[] = blok.faq_items || [];

  function toggleFaq(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div className="faq-traditional__wrapper" {...storyblokEditable(blok)}>
      <div className="faq-traditional__header">
        <TitleBlok eyebrow={blok.eyebrow} title={blok.title} />
      </div>

      <div className="faq-traditional__list">
        {faqItems.map((item: FaqItem, index: number) => (
          <div
            key={item._uid}
            className={`faq-traditional__item ${
              openIndex === index ? "is-open" : ""
            }`}
          >
            <button
              className="faq-traditional__question"
              onClick={() => toggleFaq(index)}
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${item._uid}`}
            >
              <span className="faq-traditional__question-text">
                <LetterReveal trigger={false}>
                  <span>{item.question}</span>
                </LetterReveal>
              </span>
              <span className="faq-traditional__icon" aria-hidden>
                <span className="faq-traditional__icon-bar faq-traditional__icon-bar--h" />
                <span className="faq-traditional__icon-bar faq-traditional__icon-bar--v" />
              </span>
            </button>
            <div className="faq-traditional__answer">
              <div className="faq-traditional__answer-content">
                {item.answer
                  .split(/\n+/)
                  .map((para) => para.trim())
                  .filter(Boolean)
                  .map((para, i) => (
                    <p className="p-n" key={i}>
                      {para}
                    </p>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
