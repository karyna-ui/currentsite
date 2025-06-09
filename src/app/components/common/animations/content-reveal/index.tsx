"use client";

//import useBreakpoints from "@/hooks/useBreakpoints";
import { TDuration, TEase } from "@/libs/types/gsap";
import gsap from "gsap/all";
import React, {
  cloneElement,
  createContext,
  HTMLAttributes,
  isValidElement,
  useEffect,
  useRef,
} from "react";

interface ContentRevealProps extends HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  trigger?: boolean;
  delay?: number;
  stagger?: number;
}

const ContentRevealContext = createContext<{
  isRevealed: boolean;
  setIsRevealed: (isRevealed: boolean) => void;
}>({
  isRevealed: false,
  setIsRevealed: () => {},
});

export function ContentReveal({
  children,
  trigger = false,
  delay = 0,
  stagger = 0,
  ...props
}: ContentRevealProps) {
  const elementRef = useRef<HTMLElement>(null);
  // const isDesktop = useBreakpoints();

  useEffect(() => {
    if (!elementRef.current) return;

    gsap.set(elementRef.current, { opacity: 0, force3D: true });
    // Check if the element has a data-gsap attribute and apply those values
    if (elementRef.current) {
      const dataGsap = elementRef.current.getAttribute("data-gsap");

      if (dataGsap) {
        try {
          const gsapValues = JSON.parse(dataGsap);
          // Apply the gsap values to the element
          gsap.set(elementRef.current, gsapValues);
        } catch (error) {
          console.warn("Invalid data-gsap attribute:", error);
        }
      }
    }

    const t = gsap.to(
      elementRef.current,
      trigger
        ? {
            delay: stagger,
            opacity: 1,
            x: 0,
            y: 0,
            z: 0,
            force3D: true,
            scrollTrigger: {
              trigger: elementRef.current,
              start: `top ${95 - delay * 3}%`,
              end: `bottom ${80 - delay * 3}%`,
              scrub: true,
            },
          }
        : {
            delay,
            duration: TDuration.MEDIUM,
            ease: TEase.OUT,
            opacity: 1,
          }
    );

    return () => {
      t.revert();
      t.kill();
    };
  }, [delay, stagger, trigger]);

  return <>{children}</>

  return (
    <ContentRevealContext.Provider
      value={{ isRevealed: false, setIsRevealed: () => {} }}
      {...props}
    >
      {isValidElement(children)
        ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
          cloneElement(children as React.ReactElement<any>, {
            ref: elementRef,
          })
        : children}
    </ContentRevealContext.Provider>
  );
}
