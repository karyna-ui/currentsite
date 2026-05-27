"use client";
import gsap, { RoughEase } from "gsap/all";
import { useEffect, useRef, useState } from "react";
import { ScrambleText } from "../../common/animations/scramble-text";
import "./style.scss";

interface GlitchyLabelsProps {
  content: string[];
}
export default function GlitchyLabels({ content }: GlitchyLabelsProps) {
  const [shuffledContent, setShuffledContent] = useState(content);
  const elementRef = useRef<HTMLLabelElement[]>([]);

  const getRandomInt = (min: number, max: number): number => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setShuffledContent((prev) => {
        const newArray = [...prev];
        for (let i = newArray.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
      });

      if (elementRef.current) {
        elementRef.current.forEach((el) => {
          const x = getRandomInt(-30, 30);
          const y = getRandomInt(-30, 30);
          gsap.set(el, { x, y, opacity: 0 });

          gsap.to(el, {
            opacity: 1,
            delay: Math.random() * 0.25,
            duration: Math.random() * 0.5 + 0.5,
            ease: RoughEase.config({
              strength: 3,
              points: 12,
              template: "strong.inOut",
              taper: "both",
              randomize: false,
              clamp: true,
            }),
          });
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glitchy-labels">
      {shuffledContent.map((item, index) => (
        <label
          ref={(el) => {
            if (el) elementRef.current[index] = el;
          }}
          className="label"
          key={index}
        >
          <ScrambleText delay={index * 0.05} label={item}>
            <span></span>
          </ScrambleText>
        </label>
      ))}
    </div>
  );
}
