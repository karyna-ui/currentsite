import gsap, { SplitText } from "gsap/all";
import React, {
  cloneElement,
  createContext,
  isValidElement,
  useEffect,
  useRef,
} from "react";
import "./style.scss";

const LetterRevealContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

export function LetterReveal({ children }: { children: React.ReactNode }) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = new SplitText(elementRef.current, {
      type: "words",
      wordsClass: "word",
    });

    gsap.set(s.words, { opacity: 0.15 });
    const t = gsap.to(s.words, {
      opacity: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: elementRef.current,
        start: "top 90%",
        end: "bottom 70%",
        scrub: true,
      },
    });

    return () => {
      t.kill();
    };
  }, []);

  return (
    <LetterRevealContext.Provider
      value={{ isRevealed: false, setIsRevealed: () => {} }}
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

