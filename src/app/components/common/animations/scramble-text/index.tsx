import gsap from "gsap/all";
import React, {
  cloneElement,
  createContext,
  HTMLAttributes,
  isValidElement,
  useEffect,
  useRef,
} from "react";

interface ScrambleTextProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  trigger?: boolean;
  readonly?: boolean;
  delay?: number;
  label?: string;
  symbols?: string;
  tweenLength?: boolean;
  rightToLeft?: boolean;
  revealDelay?: number;
  speed?: number;
}

const ScrambleTextContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

const DEFAULT_SYMBOLS = " %&_#{}- 0192837465 ";

// Off site-wide: the scramble is scrubbed by scroll, so labels caught
// mid-animation showed strings like "}-7%}48" while scrolling. Labels now
// render their text as-is. Set to true to bring the effect back.
const SCRAMBLE_ENABLED = false;
//const DEFAULT_SYMBOLS = " ABC DEF GHI JKLM NOPQ RSTU VW XYZ ";

export function ScrambleText({
  children,
  trigger = false,
  readonly = false,
  delay = 0,
  label,
  symbols = DEFAULT_SYMBOLS,
  tweenLength = true,
  rightToLeft = false,
  revealDelay = 0.1,
  speed = 1,
  ...props
}: ScrambleTextProps) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (readonly || !SCRAMBLE_ENABLED) return;

    const t = gsap.to(elementRef.current, {
      duration: 1,
      delay: delay,
      scrambleText: {
        text: label || elementRef.current?.textContent || "",
        chars: symbols,
        tweenLength,
        speed,
        revealDelay,
        rightToLeft,
      },
      scrollTrigger: trigger
        ? {
            trigger: elementRef.current,
            start: "top 100%",
            end: "bottom 85%",
            scrub: true,
          }
        : null,
    });

    return () => {
      if (readonly) return;
      t.revert();
      t.kill();
    };
  }, [readonly, trigger]);

  return (
    <ScrambleTextContext.Provider
      value={{ isRevealed: false, setIsRevealed: () => {} }}
      {...props}
    >
      {isValidElement(children)
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          cloneElement(children as React.ReactElement<any>, {
            ref: elementRef,
          })
        : children}
    </ScrambleTextContext.Provider>
  );
}
