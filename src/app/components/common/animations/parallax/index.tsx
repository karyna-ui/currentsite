import gsap from "gsap/all";
import React, {
  cloneElement,
  createContext,
  HTMLAttributes,
  isValidElement,
  useEffect,
  useRef,
} from "react";

interface ParallaxProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

const ParallaxContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

export function Parallax({
  children,

  ...props
}: ParallaxProps) {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const t = gsap.to(elementRef.current, {
      y: 0,
      x: 0,
      scale: 1,
      scrollTrigger: {
        trigger: elementRef.current,
        start: "top bottom",
        end: "bottom 75%",
        scrub: true,
      },
    });

    return () => {
      t.kill();
    };
  }, []);

  return (
    <ParallaxContext.Provider
      value={{ isRevealed: false, setIsRevealed: () => {} }}
      {...props}
    >
      {isValidElement(children)
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          cloneElement(children as React.ReactElement<any>, {
            ref: elementRef,
          })
        : children}
    </ParallaxContext.Provider>
  );
}
