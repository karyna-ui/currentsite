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
}

const ScrambleTextContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

const SYMBOLS = " %&_#{}- 0192837465 ";

export function ScrambleText({
  children,
  trigger = false,
  readonly = false,
  delay = 0,
  label,
  ...props
}: ScrambleTextProps) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (readonly) return;

    const t = gsap.to(elementRef.current, {
      duration: 1,
      delay: delay,
      scrambleText: {
        text: label || elementRef.current?.textContent || "",
        chars: SYMBOLS,
        tweenLength: true,
        speed: 1,
        delimiter: " ",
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
