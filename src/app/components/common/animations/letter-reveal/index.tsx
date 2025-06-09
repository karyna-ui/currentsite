"use client";
import useBreakpoints from "@/hooks/useBreakpoints";
import gsap, { SplitText } from "gsap/all";
import React, {
  cloneElement,
  createContext,
  HTMLAttributes,
  isValidElement,
  useEffect,
  useRef,
} from "react";

interface LetterRevealProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  trigger?: boolean;
  animateY?: boolean;
}

const LetterRevealContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

export function LetterReveal({
  children,
  trigger = false,
  animateY = false,
  ...props
}: LetterRevealProps) {
  const elementRef = useRef<HTMLElement>(null);
  const isDesktop = useBreakpoints();

  useEffect(() => {
    if (!isDesktop) {
      gsap.set(elementRef.current, { opacity: 1, force3D: true });
      return;
    }

    const s = new SplitText(elementRef.current, {
      type: "words, chars",
      wordsClass: "word",
      charsClass: "char",
      tag: "span",
    });

    // gsap.set(s.words, { opacity: 0.05 });
    gsap.set(s.chars, { opacity: 0.05, y: animateY ? "100%" : 0 });
    const t = gsap.to(s.chars, {
      opacity: 1,
      y: 0,
      stagger: 0.0125,
      scrollTrigger: trigger
        ? {
            trigger: elementRef.current,
            start: "top 90%",
            end: "bottom 78%",
            scrub: true,
          }
        : null,
    });

    return () => {
      s.revert();
      t.revert();
      t.kill();
    };
  }, [trigger, isDesktop]);

  return <>{children}</>

  return (
    <LetterRevealContext.Provider
      value={{ isRevealed: false, setIsRevealed: () => {} }}
      {...props}
    >
      {isValidElement(children)
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          cloneElement(children as React.ReactElement<any>, {
            ref: elementRef,
          })
        : children}
    </LetterRevealContext.Provider>
  );
}
