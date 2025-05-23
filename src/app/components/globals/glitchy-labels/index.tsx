"use client";
import { useEffect, useState } from "react";
import { ScrambleText } from "../../common/animations/scramble-text";
import "./style.scss";

interface GlitchyLabelsProps {
  content: string[];
}
export default function GlitchyLabels({ content }: GlitchyLabelsProps) {
  const [shuffledContent, setShuffledContent] = useState(content);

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
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glitchy-labels" key={shuffledContent.join(",")}>
      {shuffledContent.map((item, index) => (
        <label className="label" key={index}>
          <ScrambleText delay={index * 0.05} label={item}>
            <span></span>
          </ScrambleText>
        </label>
      ))}
    </div>
  );
}
