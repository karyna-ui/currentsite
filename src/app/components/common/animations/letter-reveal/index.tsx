import gsap, { SplitText } from "gsap/all";
import React, {
  cloneElement,
  createContext,
  HTMLAttributes,
  isValidElement,
  useEffect,
  useRef,
} from "react";
import "./style.scss";

interface LetterRevealProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  trigger?: boolean;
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
  ...props
}: LetterRevealProps) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = new SplitText(elementRef.current, {
      type: "words",
      wordsClass: "word",
    });

    gsap.set(s.words, { opacity: 0.15 });
    const t = gsap.to(s.words, {
      opacity: 1,
      stagger: 0.025,
      scrollTrigger: trigger
        ? {
            trigger: elementRef.current,
            start: "top 90%",
            end: "bottom 70%",
            scrub: true,
          }
        : null,
    });

    return () => {
      s.revert();
      t.revert();
      t.kill();
    };
  }, []);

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
