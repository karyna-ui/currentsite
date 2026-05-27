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
        <TitleBlok centered eyebrow={blok.eyebrow} title={blok.title} small />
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
              <span className="faq-traditional__icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div className="faq-traditional__answer">
              <div className="faq-traditional__answer-content">
                <p className="p-n">
                  <LetterReveal trigger={false}>
                    <span>{item.answer}</span>
                  </LetterReveal>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
